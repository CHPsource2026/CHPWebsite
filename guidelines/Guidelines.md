**Add your own guidelines here**
<!--

System Guidelines

Use this file to provide the AI with rules and guidelines you want it to follow.
This template outlines a few examples of things you can add. You can add your own sections and format it to suit your needs

TIP: More context isn't always better. It can confuse the LLM. Try and add the most important rules you need

# General guidelines

Any general rules you want the AI to follow.
For example:

* Only use absolute positioning when necessary. Opt for responsive and well structured layouts that use flexbox and grid by default
* Refactor code as you go to keep code clean
* Keep file sizes small and put helper functions and components in their own files.

--------------

# Design system guidelines
Rules for how the AI should make generations look like your company's design system

Additionally, if you select a design system to use in the prompt box, you can reference
your design system's components, tokens, variables and components.
For example:

* Use a base font-size of 14px
* Date formats should always be in the format “Jun 10”
* The bottom toolbar should only ever have a maximum of 4 items
* Never use the floating action button with the bottom toolbar
* Chips should always come in sets of 3 or more
* Don't use a dropdown if there are 2 or fewer options

You can also create sub sections and add more specific details
For example:


## Button
The Button component is a fundamental interactive element in our design system, designed to trigger actions or navigate
users through the application. It provides visual feedback and clear affordances to enhance user experience.

### Usage
Buttons should be used for important actions that users need to take, such as form submissions, confirming choices,
or initiating processes. They communicate interactivity and should have clear, action-oriented labels.

### Variants
* Primary Button
  * Purpose : Used for the main action in a section or page
  * Visual Style : Bold, filled with the primary brand color
  * Usage : One primary button per section to guide users toward the most important action
* Secondary Button
  * Purpose : Used for alternative or supporting actions
  * Visual Style : Outlined with the primary color, transparent background
  * Usage : Can appear alongside a primary button for less important actions
* Tertiary Button
  * Purpose : Used for the least important actions
  * Visual Style : Text-only with no border, using primary color
  * Usage : For actions that should be available but not emphasized

--------------

# Deployment

The user’s repo in Figma stays on develop. Day-to-day changes land there.

When the user asks to deploy, ship, or merge:

* Use only the connected GitHub repository. Do not use a remote URL, and do not use Make settings → GitHub → Push to….
* Create a feature branch that contains the changes.
* Push that branch through the GitHub connection.
* Open a pull request from the feature branch into staging.
* Do not push directly to staging or main.

If staging has new commits and the pull request conflicts:

* Pull staging into the feature branch.
* Resolve the conflicts.
* Push the feature branch again and open the pull request into staging.

Staging is required on the way to production. When the user asks for a production (main) deployment, if a staging merge and push have not occured for the new changes, merge and push them to staging first. Then finish the merge and push to production.

Once you have merged and pushed to staging, this should be the last message you show the user:
"Changes have been pushed to STAGING: https://staging.carolinahorsepark.com"

Once you have merged and pushed to main, this should be the last message you show the user:
"Changes have been pushed to MAIN: https://carolinahorsepark.com"

-->

# Deployment

Work on `develop`. Make and keep changes there until the user is ready to ship.

When the user asks to ship, deploy, or merge:

1. Move every changed file onto a feature branch.
2. Merge that feature branch into `develop`. Never skip `develop`.
3. If the user said "ship to staging" or "ship to main", merge `develop` into `staging` and push `staging`. Never skip `staging`.
4. If the user said "ship to main", merge `staging` into `main` and push `main`.

Do not ship a branch past the one the user named. "Ship to staging" stops after `staging`. "Ship to main" always goes `develop`, then `staging`, then `main`.

Once `staging` has been merged and pushed, the last message should be:
"Changes have been pushed to STAGING: https://staging.carolinahorsepark.com"

Once `main` has been merged and pushed, the last message should be:
"Changes have been pushed to MAIN: https://carolinahorsepark.com"

# Sitemap

Always update `public/sitemap.xml` in the same change whenever a page is added to or removed from the site.

- Add a `<url>` entry for every new public page, including event detail pages.
- Remove the matching `<url>` entry when a page is taken down.
- Keep sitemap URLs aligned with the live routes so every listed page exists and every public page is listed.

# Media and documents

If someone tries to upload a document, PDF, image, video, or other asset, do not add that file to the codebase.

- Instruct them to upload the file to WordPress first.
- Use the WordPress media URL from `https://cms.carolinahorsepark.com/wp-content/uploads/` in the site instead of a direct upload.
- Keep new downloads, photos, and videos on WordPress so the site links to those files rather than storing them in `public/` or source folders.

