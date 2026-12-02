export interface EmailLayoutOptions {
  title: string;
  preheader?: string;
  contentHtml: string;
}

export function renderEmailLayout(options: EmailLayoutOptions): string {
  const { title, preheader = '', contentHtml } = options;
  const currentYear = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #F8FAFC;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1E293B;
      -webkit-font-smoothing: antialiased;
    }
    table {
      border-collapse: collapse;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    .wrapper {
      width: 100%;
      background-color: #F8FAFC;
      padding: 30px 15px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #FFFFFF;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
      border: 1px solid #E2E8F0;
    }
    .header {
      background: linear-gradient(135deg, #0B1F4B 0%, #1E3A8A 100%);
      padding: 32px 30px;
      text-align: center;
    }
    .header-logo {
      color: #FFFFFF;
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin: 0;
      text-transform: uppercase;
    }
    .header-tagline {
      color: #93C5FD;
      font-size: 13px;
      margin-top: 6px;
      margin-bottom: 0;
      letter-spacing: 0.5px;
    }
    .body-content {
      padding: 36px 30px;
      line-height: 1.6;
      font-size: 15px;
      color: #334155;
    }
    .footer {
      background-color: #F1F5F9;
      padding: 24px 30px;
      text-align: center;
      font-size: 12px;
      color: #64748B;
      border-top: 1px solid #E2E8F0;
    }
    .footer a {
      color: #2563EB;
      text-decoration: none;
      font-weight: 500;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      font-size: 12px;
      font-weight: 600;
      border-radius: 20px;
      background-color: #EFF6FF;
      color: #2563EB;
      margin-bottom: 15px;
    }
    .info-card {
      background-color: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 18px 20px;
      margin: 20px 0;
    }
    .info-row {
      margin-bottom: 8px;
      font-size: 14px;
    }
    .info-row:last-child {
      margin-bottom: 0;
    }
    .info-label {
      color: #64748B;
      font-weight: 600;
      display: inline-block;
      min-width: 140px;
    }
    .info-value {
      color: #0F172A;
      font-weight: 500;
    }
    .btn {
      display: inline-block;
      background-color: #2563EB;
      color: #FFFFFF !important;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      border-radius: 6px;
      margin-top: 20px;
    }
    .btn-secondary {
      background-color: #0B1F4B;
    }
  </style>
</head>
<body>
  ${preheader ? `<div style="display:none;font-size:1px;color:#333;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">${preheader}</div>` : ''}
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <h1 class="header-logo">Swarnim Inotecs</h1>
        <p class="header-tagline">Don't Just Learn Technology. Build It.</p>
      </div>
      <div class="body-content">
        ${contentHtml}
      </div>
      <div class="footer">
        <p style="margin: 0 0 8px 0;"><strong>Swarnim Inotecs</strong> &bull; Classes 6–12 Technology Education</p>
        <p style="margin: 0 0 8px 0;">Robotics &bull; Coding &bull; AI &bull; IoT &bull; Electronics &bull; Web Development</p>
        <p style="margin: 0 0 12px 0;">
          <a href="https://sawarnim.vercel.app">Visit Website</a> &nbsp;|&nbsp;
          <a href="mailto:contact@swarniminotecs.com">contact@swarniminotecs.com</a>
        </p>
        <p style="margin: 0; color: #94A3B8; font-size: 11px;">
          &copy; ${currentYear} Swarnim Inotecs. All rights reserved.
        </p>
      </div>
    </div>
  </div>
</body>
</html>`;
}
