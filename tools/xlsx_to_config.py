#!/usr/bin/env python3
"""Tạo config.json cho app từ file Excel card pool + banlist.

Cách dùng:  python3 xlsx_to_config.py <file.xlsx> [config.json]
Cần: pip install openpyxl

Đọc sheet "CARD POOL CLASSIC 2016": cột "Card ID" và "Số bản A1"
(0 = Cấm, 1 = Giới hạn, 2 = Bán giới hạn, 3 = Không giới hạn).
Chỉ những lá có trong sheet này mới hiện trong app.
"""
import json
import sys
from datetime import date

import openpyxl

POOL_SHEET = "CARD POOL CLASSIC 2016"

RULES = [
    ["Mốc phát hành TCG", "≤ 01/03/2016"],
    ["Banlist dùng", "08/02/2016 — 10/04/2016"],
    ["Synchro / Fusion / Ritual / Xyz", "Được phép"],
    ["Pendulum Monster", "Cấm (kể cả khi chỉ triệu hồi thường)"],
    ["Link Monster / Link Summon", "Cấm"],
    ["Sân đấu", "Không có Extra Monster Zone"],
    ["Main / Extra / Side Deck", "40–60 / ≤15 / ≤15"],
    ["Tổng số bản", "Gộp Main, Extra và Side"],
    ["Hiệu ứng/errata", "Thống nhất dùng luật, card text thời 2016"],
    ["Format", "Tự thiết kế, không phải giải chính thức của Konami"],
]


def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else "config.json"
    old = {}
    try:
        with open(out, encoding="utf-8") as f:
            old = json.load(f)
    except (OSError, ValueError):
        pass

    wb = openpyxl.load_workbook(src, read_only=True, data_only=True)
    rows = wb[POOL_SHEET].iter_rows(values_only=True)
    header = [str(h).strip() if h else "" for h in next(rows)]
    i_id = header.index("Card ID")
    i_cp = header.index("Số bản A1")

    allowed, banlist = [], {}
    for r in rows:
        if r[i_id] is None:
            continue
        cid = int(r[i_id])
        copies = 3 if r[i_cp] is None else int(r[i_cp])
        allowed.append(cid)
        if copies < 3:
            banlist[str(cid)] = copies

    cfg = {
        "appName": old.get("appName", "YGO Tra Cứu"),
        "formatName": old.get("formatName", "Classic 2016 · No Pendulum · No Link"),
        "adminPinHash": old.get("adminPinHash"),
        "updated": date.today().isoformat(),
        "poolEndDate": old.get("poolEndDate", "2016-03-01"),
        "rules": old.get("rules", RULES),
        "allowed": allowed,
        "banlist": banlist,
    }
    with open(out, "w", encoding="utf-8") as f:
        json.dump(cfg, f, ensure_ascii=False, separators=(",", ":"))
    n = list(banlist.values())
    print(f"{len(allowed)} lá · Cấm {n.count(0)} · Giới hạn {n.count(1)} · Bán giới hạn {n.count(2)} → {out}")


if __name__ == "__main__":
    main()
