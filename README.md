Discover the new Google Chrome extension that will take your Roberts Space Industries experience to the next level! Introducing the Hangar Manager, a tool designed to simplify and enhance your fleet management on the Roberts Space Industries website.

🌟 Our features:

🌌 Quick Access to Your Hangar: With just one click on "My Hangar" section, you can now access a powerful new button that will download the json file.

🛸 Anonymous Data Collection: Our extension collects all your hangar information completely anonymously. Your privacy is our priority! Rest assured that no personally identifiable information is included in the downloaded file.

📂 Easy JSON Export: The collected information is saved in a JSON file that you can easily download. This file is your tool to explore new possibilities on the sctools.guildswarm.org website, where you can make the most of your resources in Star Citizen.

🔐 Full Custody of your data: We want you to feel secure using our extension. With Hangar Manager, you have absolute control over your data. We neither store nor share private information; your safety is our top priority.

🧾 Error Reports: When something the extension does for SC Tools fails, it sends GuildSwarm a short report so we can fix it: what failed, the error message, the extension's version and the SC Tools page. Never anything from your account, and no IP address or browser details are kept.

🚀 Enhance Your Star Citizen Experience: By using this extension, you not only optimize your fleet management but also contribute to creating a safer and privacy-conscious community.

👁️ Total Transparency: We share with you the public GitHub repository with the code of our extension
https://github.com/GuildSwarm/GuildswarmHangarManagerExtension

Join the Star Citizen hangar management revolution with Hangar Manager! Download it now and experience a new level of convenience and security as you explore the vast universe of Star Citizen. Your space adventure has just become more exciting and secure. Soar high and worry-free!

🔍 Who are we?

We're a group of backers that we follow and support Star Citizen from long time ago. 
We've set a goal: develop a useful set of tools for the Star Citizen Community. 
Our name's: Guildswarm

💼 What do we do?

We have always thought that websites that access your hangar immediately and require you to log in are a bit sketchy because they do not inspire confidence. In this case, the tool we want to present to you was developed by us, which is a CCU Calculator, Hangar Manager, so that we can search through the web of StarCitizen with custom filters and save some money doing the best choices uppon your case.

📜 Our policy:

Accessible to all
Do not invade privacy
TOTALLY FREE
NO LOGIN

Developed by GuildSwarm

## Development

- `npm run build` builds the Chrome Web Store version (production SC Tools only).
- `npm run build:dev` adds `sctools.dev.guildswarm.org`.
- `npm run build:local` adds SC Tools running on your machine, on any port of `localhost` or `127.0.0.1`: Vite (`pnpm dev`, 5173 or the next free port) or the SC Tools Docker image (`docker build -t sctools . && docker run -p 8080:8080 sctools` in GSWF.ScTools, no Node needed).

Load the `dist` folder in `chrome://extensions` with "Load unpacked".
