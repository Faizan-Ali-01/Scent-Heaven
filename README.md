# Scent Heaven

Scent Heaven is a small web project for an e-commerce-style site showcasing products. It uses simple HTML/JavaScript pages with TailwindCSS for styling and a Node/Express backend to serve data and handle API requests. The project bundles front-end assets using Parcel.

## Project Structure

```
about-us.html
about-us.js
cart.html
cart.js
category-card.json
chatbot.html
chatbot.js
checkout.html
checkout.js
footer.html
header.html
home.html
home.js
package.json
product.html
product.js
products.json
sample.html
script.js
style.css
tailwind.config.js
images/
    product-images/
src/
    input.css
    output.css
```

- **HTML/JS pages**: Each page has a corresponding JavaScript file for front-end logic.
- **JSON files**: `products.json` and `category-card.json` contain sample data for products and categories.
- **Static assets**: Images are stored under `images/product-images`.
- **Tailwind**: Configured via `tailwind.config.js`, with source CSS under `src/input.css` and generated styles in `src/output.css`.
- **Server**: Backend code lives in `server.js` (entry point defined in `package.json`). It uses Express to serve the site and provide an API.

## Getting Started

### Prerequisites

- Node.js v16+ (tested with v18)
- npm (bundled with Node)

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url> "Scent Heaven"
   cd "Scent Heaven"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

- **Run the server**:
  ```bash
  npm start
  ```
  This starts the Express server on `http://localhost:3000` (configurable in `server.js`).

- **Build front-end assets**:
  Parcel is used during development; you can run a build or watch command if configured. Tailwind styles are generated into `src/output.css` via PostCSS or the Tailwind CLI.

### Deployment

In production, you can serve the built assets with the Express server or host the static files on any web server. Make sure to run a Parcel build (if set up) and generate the Tailwind CSS before deploying.

## Notes

- The `start` script simply runs `node server.js`. Adjust as needed for production environments.
- There are no tests configured yet; the `test` script is a placeholder.

## License

This project is released under the ISC License. Feel free to modify and extend as needed.

---

*Generated on March 1, 2026.*
