# Security Architecture — Static Portfolio Website

## 1. Project security model

This project is a **fully static personal portfolio website** for Handiso Selamu Yisihak.

The website uses React, TypeScript, Vite, and Tailwind CSS. It has no backend, database, admin dashboard, user accounts, or authentication system.

The production website consists of frontend code and public assets delivered to visitors through a static hosting provider.

**Important:** Static hosting does not make website files private. Anything included in the deployed website can be accessed, viewed, or downloaded by visitors.

## 2. Main security objectives

- Publish only information and media approved by the client.
- Keep confidential source documents and original files outside the public website.
- Do not expose passwords, API secrets, private keys, or account credentials.
- Protect the client's privacy and the privacy of people appearing in photographs.
- Use HTTPS and secure hosting configuration.
- Keep project dependencies and deployment access under control.

## 3. Public and private files

### Public website files

The following may be included in the deployed `public/` directory only after approval:

- Professional photographs approved for public use.
- Approved biography and career information.
- Publicly shareable certificates and awards.
- Publications and links to original research sources.
- Approved CV, if the client explicitly wants it public.
- Media photographs and links that may legally be republished.

Visitors may be able to save or copy all public files. Do not assume that hiding a link or using an obscure filename makes a file private.

### Private source files

Keep these outside the website's public directory and outside the deployed build:

- Original high-resolution photo archive, if not approved for publication.
- Unredacted certificates and documents containing private identifiers.
- Personal identity documents.
- Private correspondence and client notes.
- Hosting account credentials and domain account details.
- Any confidential documents supplied for review only.

Do not place private files inside `public/`, `src/assets/`, or any folder that is copied into the production build.

## 4. Secrets and credentials

- Never put passwords, private API keys, access tokens, SSH private keys, or hosting credentials in frontend source code.
- Never commit `.env` files containing secrets.
- Do not add Firebase service-account files, database credentials, or backend secrets; this project does not need them.
- Remember that Vite variables prefixed with `VITE_` are exposed to browser code after build. They must never contain secrets.
- Use the hosting provider's secure account settings and multi-factor authentication.
- Give repository and hosting access only to people who need it.

Example `.gitignore` entries:

```gitignore
.env
.env.*
!.env.example
*.pem
*.key
*service-account*.json
private/
client-originals/
backups/
.DS_Store
Thumbs.db
```

Review the ignore rules before committing. Do not ignore approved website assets that must be deployed.

## 5. Image, certificate, and document privacy

Before publishing each asset:

1. Confirm that the client approves public use.
2. Check whether other identifiable people appear in the photograph and obtain permission where appropriate.
3. Inspect the image for visible personal information in the background.
4. Remove unnecessary metadata such as GPS location metadata from public image copies.
5. Check certificates for personal ID numbers, certificate serial numbers, QR codes, signatures, addresses, or other details that should not be public.
6. Keep the original file privately and create a separate publication copy when redaction or optimization is needed.
7. Do not alter certificate content, award names, signatures, seals, or dates in a way that changes the meaning of the document.

Do not publish a certificate or photograph if permission or publication status is uncertain.

## 6. External links and embedded media

- Use verified official profile, institutional, publication, and media URLs.
- Do not invent links or use unverified social media accounts.
- For links that open a new tab, use safe link attributes such as `rel="noopener noreferrer"` with `target="_blank"`.
- Prefer linking to the original media article or video rather than copying full third-party content.
- Do not embed third-party scripts, widgets, or trackers unless they are necessary and approved.
- Explain or disclose analytics and cookies if any are added.

## 7. Contact information

Because this is a static website:

- Use an approved public email address as a `mailto:` link, if the client provides one.
- Use verified professional social profile links where appropriate.
- Do not create a fake contact form that appears to send messages but does not.
- A working message-submission form requires an external form service or backend. Do not add one unless the client approves the service and its privacy implications.
- Do not publish private phone numbers, home addresses, or personal contact details without explicit approval.

## 8. Hosting and transport security

Deploy only to a reputable static hosting provider, such as Vercel, Netlify, GitHub Pages, or the client's existing hosting provider.

- Enable HTTPS and redirect HTTP traffic to HTTPS.
- Keep domain registrar and hosting accounts protected with strong unique passwords and multi-factor authentication.
- Restrict deployment permissions to authorized collaborators.
- Remove access for people who no longer work on the project.
- Use the hosting provider's supported security-header configuration.
- Keep DNS records and domain ownership under the client's control or clearly documented agreement.
- Do not publish development or preview deployments containing unapproved content.

## 9. Recommended HTTP security headers

Configure headers through the selected hosting provider where supported. Review the final policy against the site's actual scripts, fonts, images, and external links.

Suggested starting points:

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

A Content Security Policy (CSP) can further restrict where scripts, styles, images, fonts, and connections load from. Add it only after identifying the resources the site genuinely uses; an overly strict policy can break the website. Prefer a restrictive policy and test it before production.

Do not set `Strict-Transport-Security` until HTTPS is correctly configured for the domain and all required subdomains.

## 10. Dependencies and source code

- Use only necessary packages.
- Prefer maintained packages from trusted sources.
- Review dependencies before installing them.
- Run dependency and vulnerability checks periodically.
- Update packages carefully and test the site after updates.
- Do not execute unknown scripts or copy untrusted code into the project.
- Keep the source repository private if the client wants the implementation kept confidential. A private repository does not make deployed website content private.

## 11. Build and deployment checks

Before every production deployment:

- [ ] Search the project for passwords, tokens, API keys, and private credentials.
- [ ] Confirm no private originals or confidential documents are in the public asset folders.
- [ ] Confirm all photos, certificates, CV files, and captions are approved.
- [ ] Check certificate images for private identifiers and QR codes.
- [ ] Confirm all external URLs are correct.
- [ ] Run the production build and resolve errors.
- [ ] Inspect the generated `dist/` directory to confirm it contains only public website files.
- [ ] Test the site over HTTPS.
- [ ] Check mobile and desktop layouts.
- [ ] Verify that no unapproved preview or staging deployment is publicly accessible.

## 12. Incident response

If private information or an unapproved document is published:

1. Remove the affected file and its references from the deployed website immediately.
2. Redeploy the corrected site.
3. Check whether the file remains accessible through direct URLs, previews, or caches.
4. If a credential was exposed, revoke or rotate it immediately.
5. Inform the client and agree on any further action.
6. Review how the file entered the public build and update the process to prevent recurrence.

## 13. Explicitly excluded security systems

The following are not part of this static website architecture:

- Firebase Authentication
- Firestore security rules
- Firebase Storage rules
- Supabase authentication or database policies
- Admin login or role management
- Backend API authorization
- Server-side database access

Do not implement these systems unless the client later changes the project from a static portfolio to a dynamic application.

## Final security instruction

Build and deploy a static website that contains only client-approved public content. Treat every deployed asset and frontend file as publicly accessible. Keep confidential originals and credentials outside the website project and production build. Use HTTPS, secure hosting accounts, careful asset review, and a deployment checklist before publishing.
