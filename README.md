# [Zan Cerne - Website](https://cernezan.com/)

This is my personal website. I made the code public to help you build yours.

## Stack

-   [Astro](https://astro.build/) - Base framework
-   [TinaCMS](https://tina.io/) - Content management system
-   [TailwindCSS](https://tailwindcss.com/) - CSS framework (styling)
-   Github Actions - Deployment to a static host

## Project Structure

-   `src` - Source code
    -   `components` - Reusable components
    -   `content` - Content (markdown files) managed by TinaCMS
    -   `layouts` - Blog, page and main layout
    -   `pages` - index, blog, about...
    -   `styles` - Global style

## Development

Install dependencies:
`npm install`

Run:
`npm run dev`

## IndexNow

After each deploy, `scripts/indexnow.mjs` tells Bing and other IndexNow search engines to recrawl the site. The key is in the script and in `public/<key>.txt`; the two must match.

## Cloning the project

Feel free to explore the code behind my website for inspiration or as a learning reference. Don't copy the code directly, and ensure you remove personal content, blog posts and more. The project is not intended to be used as a template.

[Visit the webiste - cernezan.com](https://cernezan.com/).
