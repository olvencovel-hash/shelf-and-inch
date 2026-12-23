# Shelf & Inch
- `config.json`: site name, web address, Amazon tag, contact email
- `content.py`: guides. `static/`: fit tool and styles
- Preview: `node pins.js && python3 build.py`, then open `public/index.html`
- Publish: push to `main`. GitHub Actions builds the site and puts it on GitHub Pages
- `pinterest-pins.csv`, `pinterest-pins-2.csv`: first and second batch of pin titles, descriptions and links. Only valid once `base_url` is the real address

Leave `amazon_tag` empty until Amazon issues one. Adding it turns on tagged links and disclosures together.
Rules: no Amazon prices, photos, ratings or copied reviews. No claims of testing that didn't happen. No buying through our own links.
