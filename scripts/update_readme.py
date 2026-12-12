#!/usr/bin/env python3
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
API_URL = 'https://qingsubijia.top/api/public/prices.json'


def main():
    req = urllib.request.Request(API_URL, headers={'User-Agent': 'ai-subscription-price-tracker/1.0'})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode('utf-8'))

    (ROOT / 'data').mkdir(parents=True, exist_ok=True)
    (ROOT / 'data/latest.json').write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )

    lines = [
        f"_Updated at: `{data.get('updated_at', '')}` (UTC)_",
        "",
        "| 套餐 / Plan | 官方参考 / Official | 市场最低 / Floor | 带质保起价 / Warranty | 较官方省 / Save | 30天区间 / 30d Range | 详情 / Link |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for p in data.get('plans', []):
        off = f"${p['official_usd']} (≈¥{p['official_cny']})" if p.get('official_cny') else '-'
        floor = f"**¥{p['market_floor']}**" if p.get('market_floor') is not None else '-'
        war = f"¥{p['warranty_floor']}" if p.get('warranty_floor') is not None else '-'
        disc = f"{p['discount_vs_official_pct']}%" if p.get('discount_vs_official_pct') is not None else '-'
        rng = f"¥{p['min_30d']} – ¥{p['max_30d']}" if p.get('min_30d') is not None and p.get('max_30d') is not None else '-'
        lines.append(f"| {p['title']} | {off} | {floor} | {war} | {disc} | {rng} | [查看比价]({p['url']}) |")

    readme_path = ROOT / 'README.md'
    txt = readme_path.read_text(encoding='utf-8')
    start_marker = '<!-- PRICE_TABLE_START -->'
    end_marker = '<!-- PRICE_TABLE_END -->'
    s_idx = txt.index(start_marker) + len(start_marker)
    e_idx = txt.index(end_marker)
    new_txt = txt[:s_idx] + '\n' + '\n'.join(lines) + '\n' + txt[e_idx:]
    readme_path.write_text(new_txt, encoding='utf-8')
    print(f"Updated README.md with {len(data.get('plans', []))} plans")


if __name__ == '__main__':
    main()
