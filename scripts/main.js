/**
 * Renders dynamic portfolio sections from window.PORTFOLIO_DATA (defined in data.js).
 * Uses textContent rather than HTML strings so special characters never break markup.
 */
(function () {
  "use strict";

  const ARROW_EXTERNAL = "\u2197"; // ↗
  const ARROW_INTERNAL = "\u2192"; // →
  const DOT_SEPARATOR = " \u00b7 "; // ·

  /**
   * Create a DOM element with an optional class name and plain-text content.
   */
  function createElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isExternalUrl(href) {
    return typeof href === "string" && /^https?:\/\//i.test(href);
  }

  /**
   * Configure link destination and security attributes for external URLs.
   */
  function configureLink(anchor, href, forceExternal) {
    const external = forceExternal ?? isExternalUrl(href);
    anchor.href = href || "#";
    if (external) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return external;
  }

  function createArrow(className, external) {
    const arrow = createElement("span", className, external ? ARROW_EXTERNAL : ARROW_INTERNAL);
    arrow.setAttribute("aria-hidden", "true");
    return arrow;
  }

  function formatTech(tech) {
    if (Array.isArray(tech)) {
      return tech.filter(Boolean).join(DOT_SEPARATOR);
    }
    return typeof tech === "string" ? tech : "";
  }

  function renderPoints(points, className) {
    if (!Array.isArray(points) || points.length === 0) return null;

    const list = createElement("ul", className);
    for (const point of points) {
      if (point) list.appendChild(createElement("li", null, point));
    }
    return list.childElementCount > 0 ? list : null;
  }

  function renderExperience(items) {
    const section = document.getElementById("experience");
    const list = document.getElementById("experience-list");
    const navLink = document.getElementById("nav-experience");
    if (!section || !list) return;

    list.replaceChildren();
    const hasItems = Array.isArray(items) && items.length > 0;
    section.hidden = !hasItems;
    if (navLink) navLink.hidden = !hasItems;
    if (!hasItems) return;

    for (const item of items) {
      const article = createElement("article", "experience-item");
      const header = createElement("div", "experience-header");
      const primary = createElement("div", "experience-primary");

      if (item.role) primary.appendChild(createElement("h3", "experience-role", item.role));
      if (item.organization) primary.appendChild(createElement("p", "experience-org", item.organization));
      header.appendChild(primary);

      const meta = [item.period, item.location].filter(Boolean).join(DOT_SEPARATOR);
      if (meta) header.appendChild(createElement("p", "experience-meta", meta));
      article.appendChild(header);

      const techLine = formatTech(item.tech);
      if (techLine) article.appendChild(createElement("p", "experience-tech", techLine));

      const points = renderPoints(item.points, "item-points");
      if (points) article.appendChild(points);

      list.appendChild(article);
    }
  }

  function renderProjects(items) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(items)) return;

    grid.replaceChildren();

    for (const project of items) {
      const card = createElement("article", "project-card");

      if (project.title) card.appendChild(createElement("h3", "project-title", project.title));

      const techLine = formatTech(project.tech);
      if (techLine) card.appendChild(createElement("p", "project-tech", techLine));

      const points = renderPoints(project.points, "item-points project-points");
      if (points) card.appendChild(points);

      if (project.url) {
        const footer = createElement("div", "project-footer");
        const link = createElement("a", "project-link");
        const external = configureLink(link, project.url);

        link.appendChild(createElement("span", null, project.linkLabel || "View on GitHub"));
        link.appendChild(createArrow("link-arrow", external));
        footer.appendChild(link);
        card.appendChild(footer);
      }

      grid.appendChild(card);
    }
  }

  function renderContacts(items) {
    const grid = document.getElementById("contact-grid");
    if (!grid || !Array.isArray(items)) return;

    grid.replaceChildren();

    for (const contact of items) {
      const card = createElement("a", "contact-card");
      const external = configureLink(card, contact.href, contact.external);

      const topRow = createElement("span", "contact-top");
      topRow.appendChild(createElement("span", "contact-label", contact.label || ""));
      topRow.appendChild(createArrow("contact-arrow", external));

      card.appendChild(topRow);
      card.appendChild(createElement("span", "contact-value", contact.value || ""));
      grid.appendChild(card);
    }
  }

  function init() {
    const data = window.PORTFOLIO_DATA || {};
    renderExperience(data.experience);
    renderProjects(data.projects);
    renderContacts(data.contacts);
  }

  init();
})();
