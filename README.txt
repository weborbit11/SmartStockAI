SmartStock AI — Market Dashboard Update

Upload these files to the root of your existing SmartStockAI GitHub repository, replacing the matching files:
- index.html
- style.css
- app.js

This update adds a clear Market Watch table for NIFTY 50, BANK NIFTY, SENSEX, INDIA VIX, RELIANCE and HDFCBANK. It intentionally shows dashes until a legitimate data provider/API is connected. It does not generate fake prices and does not yet provide live quotes.

GitHub Pages can host the front end, but live market data generally needs an authorized provider and often a small secure backend/proxy. Never put secret API keys in app.js or any public GitHub file.
