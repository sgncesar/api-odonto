#!/usr/bin/env python3
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

NS = {
    "a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
}


def col_index(cell_ref: str) -> int:
    match = re.match(r"([A-Z]+)", cell_ref or "")
    if not match:
      return 0
    total = 0
    for char in match.group(1):
        total = total * 26 + ord(char) - 64
    return total - 1


def parse_sheet(path: str):
    with zipfile.ZipFile(path) as archive:
        shared = []
        if "xl/sharedStrings.xml" in archive.namelist():
            root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
            for item in root.findall("a:si", NS):
                texts = [text.text or "" for text in item.iterfind(".//a:t", NS)]
                shared.append("".join(texts))

        workbook = ET.fromstring(archive.read("xl/workbook.xml"))
        sheets = workbook.find("a:sheets", NS)
        first_sheet = list(sheets)[0]
        rel_id = first_sheet.attrib.get(f"{{{NS['r']}}}id")

        rels = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
        rel_map = {item.attrib["Id"]: item.attrib["Target"] for item in rels}
        target = "xl/" + rel_map[rel_id].lstrip("/")

        sheet = ET.fromstring(archive.read(target))
        sheet_data = sheet.find("a:sheetData", NS)

        rows = []
        for row in sheet_data.findall("a:row", NS):
            values = []
            for cell in row.findall("a:c", NS):
                idx = col_index(cell.attrib.get("r", "A1"))
                while len(values) < idx:
                    values.append("")

                cell_type = cell.attrib.get("t")
                value = ""

                if cell_type == "inlineStr":
                    texts = [text.text or "" for text in cell.iterfind(".//a:t", NS)]
                    value = "".join(texts)
                else:
                    raw = cell.find("a:v", NS)
                    if raw is not None and raw.text is not None:
                        value = raw.text
                        if cell_type == "s":
                            value = shared[int(value)]

                values.append(value)

            rows.append(values)

        return rows


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "file_path_required"}))
        sys.exit(1)

    rows = parse_sheet(sys.argv[1])
    print(json.dumps({"rows": rows}, ensure_ascii=False))


if __name__ == "__main__":
    main()
