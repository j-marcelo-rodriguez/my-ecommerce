export function Footer() {
    const year = new Date().getFullYear();
    return `
    <div class="footer">
      <p>© ${year} CrazyStore — All rights reserved.</p>
    </div>
  `;
}
