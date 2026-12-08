// Keep the historical /repairs URL crawlable without adding a second redirect
// after the apex-to-www canonical host redirect. The canonical remains /services.
export { metadata, default } from "../services/page";