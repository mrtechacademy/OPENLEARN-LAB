/* Web Browsers, from everyday browsing to building and testing websites. */
LIB.browsers = {
  n: 'Web Browsers',
  tag: 'Use and understand Google Chrome, Microsoft Edge, Firefox, Opera GX and Opera Mini.',
  resources: [
    ['Google Chrome', 'https://support.google.com/chrome/'],
    ['Microsoft Edge', 'https://support.microsoft.com/en-us/edge/'],
    ['Mozilla Firefox', 'https://support.mozilla.org/en-US/products/firefox'],
    ['Opera GX', 'https://www.opera.com/gx'],
    ['Opera Mini', 'https://www.opera.com/mini'],
  ],
  L: [],
};

(() => {
  // Each row has a title, a short explanation or activity, and one takeaway.
  function addUnit(unit, rows) {
    U('browsers', unit, rows.trim().split('\n').map((row) => row.trim().split(' | ')));
  }

  addUnit('Foundations', `
    What a Browser Does | A browser retrieves web resources and turns them into pages you can read and use. Open a familiar page and identify its text, images and interactive controls. | The browser turns downloaded resources into an interactive page.
    The Web and the Internet | The internet connects networks. The web uses those connections to serve documents and applications. Email can use the internet even when you read it through a separate mail app. | The web is one service that uses the internet.
    Browser or Search Engine? | Firefox is a browser. A search engine is a service that finds pages. Type an address you know and then search for the same site. Compare the destination and the list of results. | An address opens a place; a search finds possible places.
    The Address Bar | The address bar can navigate to a URL or send a search to your chosen search engine. Try an exact address and a general question to see the difference. | What you enter determines whether the browser navigates or searches.
    Parts of a URL | In https://example.com/guide?level=1#start, https is the scheme, example.com is the host, /guide is the path, level=1 is the query and start is the fragment. | URL parts identify the service, resource and sometimes a place on the page.
    Domains and Subdomains | In docs.example.com, docs is a subdomain of example.com. Read the full host when checking who runs a site. A familiar word elsewhere in a URL can belong to another domain. | Check the complete host before trusting a link.
    Links and Destinations | A link label can say one thing while its address points elsewhere. Hover on desktop or preview the link on mobile before opening an unfamiliar destination. | A link’s address matters more than its label.
    Webpages and Websites | A webpage is a single document or view. A website commonly links several views under related addresses. Compare a library home page with a specific catalog entry. | One website can contain many pages.
    Browsers and Web Apps | A web app uses the browser for activities such as editing text or playing games. Some can be installed with their own launcher when the browser and site support it. | Web apps use browser technology even when they open in their own window.
    Tabs, Windows and Profiles | Tabs share a window. Windows can share a profile. Profiles keep separate sets of data such as bookmarks and sign-ins. Sketch those relationships. | Opening a new window does not automatically start a separate profile.
    Browser Engines | A browser engine interprets web content. Chrome, desktop Edge and desktop Opera GX use Chromium and Blink, while desktop Firefox uses Gecko. Platform rules can change mobile engine choices. | Different browsers can share an engine.
    HTML on a Page | HTML describes the structure and meaning of content. A heading, a link and a list are different kinds of HTML elements. Find one example of each on a simple page. | HTML gives content structure and meaning.
    CSS on a Page | CSS controls presentation such as color, spacing and layout. Think of a page as changing its clothes while keeping the same words and headings. | CSS changes how structured content appears.
    JavaScript on a Page | JavaScript can respond to actions, fetch data and update a page. A quiz can use it to show whether you chose the correct answer. | JavaScript can change what happens after you interact.
    The Browser and the Server | Your device asks a server for a resource. The server answers with data and a status. The browser can make several requests to assemble a single page. | A webpage can require many requests to one or more servers.
    Links to Page Sections | A fragment after # often scrolls to a named section. Click a contents link and watch the address. A site can also use a fragment to manage its own view. | A fragment can point to a place inside a page.
    Localhost and Local Files | Localhost normally refers to your own device. A file address opens a file directly; a localhost address goes through a local server. On your phone, localhost points to the phone. | Localhost means the device running that browser.
    Desktop and Mobile Layout | The same address can show a different layout on a small screen. Compare the navigation at a wide and narrow width. Look for the same actions in different places. | A responsive site adapts to the available space.
    Choose a Browser for a Task | Compare access to your school tools, device support, accessibility and how much data you have. Try the same safe site in two browsers and record useful differences. | The best fit depends on the task and device.
  `);

  addUnit('Everyday Browser Skills', `
    Open a Link in a New Tab | Use the link menu to open a second page and keep your first place. Try it on a library link, then return to the original tab. | A new tab lets you follow a link without losing your place.
    Reopen a Closed Tab | Many desktop browsers use Ctrl+Shift+T or Command+Shift+T to reopen a recently closed tab. Close a practice tab and recover it. | Recently closed tabs can usually be recovered in normal browsing.
    Pin Important Tabs | Pinning makes a tab smaller and easier to find in supported browsers. Pin one reference tab and see whether its title becomes an icon. | Pinning organizes the tab strip.
    Group Related Tabs | If tab groups are available, put related pages in a named group. Collapse the group and see which tabs remain visible. | Named groups keep projects separate in one window.
    Find an Open Tab | Use a tab-search command where available or read tab titles from the tab overview. Find a tab whose title is partly hidden in the tab strip. | A title or address can help locate an open tab quickly.
    Navigate Back and Forward | Visit three linked pages, then move back and forward. Opening a new destination after going back can change which pages are available in the forward history. | Back and Forward use the history of the current tab.
    Reload a Page | Reload asks the browser to load the current page again. Try it on a public page with no unsaved work. Check what stays the same. | Reloading can interrupt work that was only on the page.
    Find Text on a Page | Use Ctrl+F or Command+F on desktop and search for a unique word. Step through the matches and compare this with searching the web. | Find searches the current page for matching text.
    Create a Bookmark | Bookmark a trusted reference and rename it so the name explains why you saved it. Open it from your bookmarks to verify the destination. | A bookmark saves a link and a label.
    Organize Bookmark Folders | Create a practice folder for three sources. Move the bookmarks, then check that each address still opens the expected page. | Folders organize saved links without changing their destinations.
    Export and Import Bookmarks | Some desktop browsers can export a bookmark file and import it elsewhere. Check the destination folder after a test import and look for duplicates. | An exported bookmark file can help move links between browsers.
    Browser History | History records many pages visited in a regular session. Search it for a safe page you opened today. Private sessions handle local history differently. | History can help recover an address you did not bookmark.
    Find a Downloaded File | Open the browser’s downloads list and find a sample file from a trusted source. Use its folder shortcut to locate the actual file. | The downloads list and the file on disk are separate things.
    Pause and Resume Downloads | Some downloads can pause or resume, depending on the browser and server. Observe the controls for a harmless large file without needing to cancel it. | A resumed download requires support from the server and browser.
    Preview Before Printing | Print preview shows page breaks, paper size and scaling. Try landscape and portrait before printing. Save a practice page as a PDF if available. | Preview catches layout problems before using paper.
    Zoom for Readability | Change browser zoom and watch the text and page layout. Reset zoom when you finish. Try the site with a narrow window and large text. | Zoom changes how much content fits on screen.
    Keyboard Navigation | Press Tab to move through controls, Shift+Tab to move backward and Enter to activate a link. Check whether the focused element has a visible outline. | A visible focus indicator shows where keyboard actions go.
    Reader View | Reader views can simplify supported articles. Compare the original page and simplified view for headings, images and missing interactive parts. | Reader views help with articles and may omit interactive tools.
    Built-in Page Translation | Use a language option when your browser offers translation for a public article. Compare a short passage with the original and check names and numbers. | Machine translation can change meaning, so check important details.
    Reading Pages Offline | Save an article using a supported offline feature and try it without a connection. Check whether images and links were saved too. | Offline reading depends on what the app actually stored.
    Startup Page, Home and New Tab | A browser can have different settings for startup, the Home button and a new tab. Compare each behavior with a harmless practice URL. | Each of these settings controls a different entry point.
    Change the Default Browser | Use your device’s default apps settings if you want links from other apps to open in a different browser. Test with a safe link from a note. | A default browser setting chooses which app opens general web links.
    Set a Default Search Engine | The browser can send address-bar searches to a chosen provider. Open the search settings and check which service receives your searches. | The default search provider and the default browser are separate choices.
    Accessibility Preferences | Try text size, contrast and reduced motion. Navigate with the keyboard and confirm you can reach every required action. | A good browsing setup works for your eyes and your input method.
    Research with Tabs and Bookmarks | Research a simple question with two trusted sources. Save both links in one folder and record what each source contributed. | Organizing sources makes it easier to check your own work later.
  `);

  addUnit('Privacy and Online Safety', `
    What HTTPS Protects | HTTPS encrypts traffic between your browser and the host it connects to. Look at the scheme on a trusted page and confirm the domain too. | Encryption protects the connection; check the destination separately.
    When a Certificate Warning Appears | A certificate warning means the browser could not confirm the expected secure connection. Check the address and device clock, then ask a trusted adult or administrator if it persists. | Stop and verify when the browser cannot establish trust.
    Recognize Phishing Links | Look for misspellings, urgent requests and unexpected sign-in screens. Navigate to the service directly from a saved trusted address when in doubt. | A trusted route to a service reduces the risk from a misleading link.
    Unique Passwords | Reusing a password means one leak can affect several accounts. A password manager can help generate and save a different password for each service. | A unique password limits the harm from a single leak.
    Passkeys | A passkey uses a cryptographic credential associated with the real service. The device may ask you to unlock it with a PIN or biometric check. | Passkeys help prevent signing in to an imitation site.
    Two-Step Verification | A second step can ask for a device approval or security key. Approve a request only when you started the sign-in yourself. | An unexpected approval request can be a sign someone else is trying to sign in.
    Recovery Options | A recovery phone or email can help prove account ownership. Review official recovery instructions before you lose access, and keep recovery information current. | Prepare recovery methods while you can still sign in.
    Cookies and Sessions | A site can store a cookie to remember a session or preference. Signing out ends the session according to the site’s rules. Clearing its cookies usually removes the local sign-in token. | Cookies can keep a session active across page loads.
    First-Party and Third-Party Cookies | A page can include resources from another organization. Cookie context depends on which site is open and which site sets or receives the cookie. | Embedded resources may have a different cookie context from the page.
    Tracking Protection | Browsers can restrict known trackers or cross-site storage. When comparing settings, note both what they block and whether your needed site still works. | Privacy protections can affect embedded content.
    What Private Browsing Does | Private windows generally keep their browsing history and session cookies separate from normal windows and discard them after the session closes. Downloaded files can remain. | Private browsing mainly limits what the browser stores locally.
    Who Can Still See Your Activity? | A site you sign in to can see what you do there. A school or workplace may also have network or device policies. Private windows do not change those relationships. | Local privacy and network visibility are different.
    Camera and Microphone Permissions | Grant a permission to a site when the action needs it, such as joining a call. Revoke it later from the site’s permissions if you no longer need it. | Give microphone and camera access to the sites you choose.
    Location Permissions | Location access can reveal where you are. If a weather site only needs a city, try entering the city yourself. | Share only the location detail the task needs.
    Browser Notifications | Websites can ask to send desktop or mobile notifications. Review allowed sites and remove a permission if the messages are unwanted. | Notification permission lets a site reach you outside the page.
    Extension Permissions | An extension may request the ability to read or change websites you visit. Read its permissions and publisher information before installing it. | A browser extension can have access to sensitive browsing activity.
    Update the Browser | Browser updates fix bugs and security weaknesses. Check the browser’s About or update page and follow its restart instructions after saving your work. | A restart can be required to finish applying an update.
    Verify Downloads | Download software through an official vendor or trusted store. Compare the filename and publisher with the vendor’s instructions before opening it. | Where a file came from matters when judging whether it is safe.
    Account Sign-In vs. Browser Sync | Signing into a website opens that service. Signing into a browser can sync selected data across devices. Check which account and data categories each setting controls. | A website account and a browser sync account serve different purposes.
    Browser Profiles on Shared Devices | Use separate profiles for different people where possible. When borrowing a device, avoid saving your password and sign out when finished. | A separate profile helps keep bookmarks and sessions apart.
    Clear Data for One Site | Remove only the affected site’s stored data when troubleshooting. Expect that site to sign you out or forget preferences. | Site-specific cleanup limits changes to other sites.
    Review Autofill Data | Check which names, addresses and payment details the browser can fill. On shared devices, turn off saving details you do not want others to use. | Autofill can expose saved personal information to the wrong person.
    Pop-Ups and Redirects | A new window might be part of a login or an unwanted ad. Allow a blocked pop-up only for a site you trust and a task that needs it. | Pop-up permissions are most useful when they are specific.
    QR Codes and Short Links | QR codes and shortened links can hide the destination until you open a preview. Check the domain before following a code from a poster or message. | Preview hidden destinations before navigating.
    Run a Privacy Checkup | Review the permissions for two familiar sites, find the browser’s update screen and check what sync includes. Record which settings you chose and why. | Regular reviews make browser privacy choices easier to understand.
  `);

  addUnit('Fix Common Browser Problems', `
    Start with the Exact Error | Record the error text, address and action that caused it. Describe what you expected and what actually happened. | Exact details make a problem easier to reproduce.
    One Site or Every Site? | Open two other trusted websites. If all three fail, examine the connection. If only one fails, compare its address and status. | Test the scope before changing settings.
    Check the URL for Typos | Read the address carefully, including the domain and any port number. Try a trusted bookmark or official directory entry for comparison. | A small address mistake can point to a completely different place.
    Understand a DNS Error | A name lookup error can result from a typo, a resolver problem or a domain that no longer exists. Compare with a known good address first. | DNS resolves names so the browser can contact a destination.
    Diagnose a Localhost Error | Check that the local server started and that the port matches the URL. A page on localhost:8080 is separate from one on localhost:3000. | The server must be listening on the port you open.
    Understand 404 and 500 | A 404 usually means the server could not find the resource. A 500 indicates an internal server error. Try the website home page to narrow down the issue. | HTTP status codes help identify where a request failed.
    Compare Browsers | Open the same address in a second browser. Record the device, browser version and whether the problem happens after the same steps. | A comparison can separate a browser-specific issue from a website issue.
    Test with Extensions Off | Temporarily disable an extension you suspect, test again and re-enable it afterward. Test one change at a time. | Changing one thing helps identify the cause.
    Repair a Sign-In Loop | Check whether the correct account is selected, then verify required cookies or pop-ups for the trusted service. Use the service’s official recovery flow if credentials fail. | Separate an account problem from a browser session problem.
    Handle Too Many Redirects | Redirect loops can involve old site data or a server setting. Try the official entry address and clear only that site’s data if you can sign back in. | A redirect loop sends the browser repeatedly between addresses.
    Check Microphone Input | Confirm the site’s permission and the input selected in the call app. Use the input meter to check whether the chosen microphone hears you. | Permission and the selected input are separate checks.
    Check Camera Input | Close other apps that may use the camera, verify the site permission and select the intended camera. Test video on a trusted page. | A camera can be available on the device but busy or blocked for a site.
    Fix Silent Audio | Check tab mute, device output and the website player volume. Some browsers also wait for a click before allowing sound. | Sound can be controlled by the site, browser and device.
    Diagnose a Stuck Download | Check available disk space, the connection and whether the file still exists on the source site. Read any warning before retrying. | A download can fail at the source, connection or local storage.
    Find the Source of Slowness | Compare a simple page and a media-heavy page. Check whether many apps or tabs are running before changing browser settings. | Slow browsing can come from the page, the network or the device.
    Separate Cache from Cookies | Cached assets help pages load faster. Cookies can carry sign-in state. Try a reload before deleting cookies you still need. | Cache and cookies have different jobs.
    Check Zoom and Window Size | Reset browser zoom and compare a wider window. Check whether a missing button moved into a menu. | Layout can hide controls in a smaller view without removing them.
    Report a Browser Bug | Describe the steps, exact error, version and expected result. If you include a screenshot, remove account names, tokens and private messages. | A useful bug report is reproducible and protects private data.
    Troubleshooting Practice | Pick a safe problem such as a mistyped local URL. Write a likely cause, test one change, observe what happened and record the fix. | Test one idea at a time and keep the evidence.
  `);
  addUnit('Google Chrome', `
    Get Started with Chrome | Find Google’s official Chrome download page or your device’s app store. After opening the app, locate the address bar, tab switcher and browser menu. | Start by recognizing Chrome’s main controls.
    Create a Chrome Profile | Use the profile menu to see how Chrome separates browser data. Use a practice profile for a school project if your device allows it. | Profiles keep different sets of bookmarks, history and preferences.
    Use Chrome as a Guest | On desktop, Guest mode opens a temporary session separate from existing profiles. Practice opening a public page and closing the session. | A Guest window avoids using another person’s Chrome profile.
    Understand Chrome Incognito | Open an Incognito window and read its explanation. Compare the local history after visiting a public page in regular and Incognito windows. | Closing Incognito clears its session data; websites can still see activity.
    Organize Chrome Tab Groups | Create a group for a school project and name it after the assignment. Collapse and reopen the group as you switch tasks. | A useful group name makes related tabs easy to return to.
    Find Tabs with Chrome Tab Search | Open several public pages with different titles. Use Chrome’s tab search to locate the one with a word you remember. | Searching tabs is faster when you remember a distinct title.
    Chrome Bookmarks and Reading List | Save one permanent reference as a bookmark and put one article on the reading list if available. Open both later to compare the two workflows. | Bookmarks and reading lists can serve different reading habits.
    Read with Chrome Reading Mode | Open a supported article in Chrome’s reading mode if available. Compare the article text with the original and find the text size controls. | Reading mode can make long articles easier to follow.
    Translate a Page in Chrome | Try Chrome’s translate control on a public page in another language. Check whether the control lets you change the detected source and selected target. | Check both languages before relying on a translated page.
    Review Chrome Site Permissions | Open the controls beside a trusted site’s address and inspect which permissions it has. Locate the full permissions page in Settings for comparison. | Chrome can manage access one website at a time.
    Use Chrome Safety Check | Open Safety Check and read the categories on your version. Address a real alert by following the displayed instructions and saving open work first. | Safety Check brings several browser checks together.
    Understand Chrome Safe Browsing | Read the current protection choices in Chrome settings. Learn how Chrome can warn about dangerous pages or downloads and where to view details. | A browser warning is a reason to verify the page or file.
    Chrome Memory Saver | If Chrome offers Memory Saver, observe how an inactive tab behaves when you return to it. Save any open work before testing. | Memory Saver can free memory by deactivating unused tabs.
    Chrome Downloads | Download a harmless file from an official source and locate it in Downloads. Use the folder action to find its storage location. | Chrome’s Downloads page helps locate a file after the download.
    Manage Chrome Extensions | Visit the extension manager and inspect the permissions of an extension you already know. Check whether it can run on all sites or only certain sites. | Extension access should match what the extension actually needs.
    Update Chrome | Open About Google Chrome on desktop to see the version and update state. Save work before following any restart prompt. | The About page can show whether Chrome is ready to update.
    Move Chrome Bookmarks | Export practice bookmarks and import them into a separate profile where available. Count the bookmarks before and after to spot duplicates. | Test a move with a small set first.
    Use Chrome Sync Carefully | Review which data Chrome can save to your Google Account. Compare bookmarks and saved passwords as two categories with different privacy implications. | Chrome account settings control which browsing data is available across devices.
    Check Chrome Task Manager | On supported desktop versions, compare a simple page and a busy page in Chrome Task Manager. Watch how the displayed CPU and memory figures change. | A browser task manager can help identify a resource-heavy tab.
    Chrome Practice Challenge | Make a named group, save a trusted source, find its site permissions and record your Chrome version. Explain what each action does. | A repeatable workflow combines organization, permissions and updates.
  `);

  addUnit('Microsoft Edge', `
    Get Started with Edge | Use Microsoft’s official page or your device’s app store. Find the Edge menu, address bar, Favorites and the profile control before opening a second page. | Microsoft Edge is the browser; Microsoft is its maker.
    Edge Profiles | Use the profile menu to see how Edge separates work, school and personal browsing. Open a practice profile only when allowed on your device. | Choose the right profile before saving links or signing in.
    Edge InPrivate | Read the information on a new InPrivate tab and try a public page. Check which downloads or saved items remain after closing the window. | InPrivate reduces local browsing traces from the session.
    Add an Edge Favorite | Save a safe page to Favorites and name it clearly. Create a folder for a subject and find the link again from the Favorites menu. | An Edge Favorite is a bookmark.
    Import Browser Data into Edge | Use Edge’s import settings to review which categories are available from another browser. Start with bookmarks if that is all you want to move. | Import choices let you control what gets copied.
    Edge Vertical Tabs | If your Edge version offers vertical tabs, switch the layout and compare how much of each title you can read. Try a narrow window too. | Vertical tabs can make long tab titles easier to see.
    Edge Tab Groups | Name a tab group for research and collapse it. Add a new tab to the group from its tab menu. | Groups keep related pages together inside an Edge window.
    Edge Split Screen | In a supported desktop version, use Split Screen for two public pages. Compare two articles without switching tabs and check where each address is displayed. | Split Screen places two pages side by side in the browser.
    Read Aloud in Edge | Open a public article and try Read Aloud if it is available. Compare two reading speeds and pause at a heading. | Adjusting reading speed can help you follow a passage.
    Edge Immersive Reader | On a supported article, open Immersive Reader and find the text settings. Compare the view with the original page for controls that might be missing. | Immersive Reader emphasizes reading over page decoration.
    Edge Translate | Try Edge translation on a public page in an unfamiliar language. Check place names and key figures against the original page. | A translated page still benefits from a check of important details.
    Edge Tracking Prevention | Explore Basic, Balanced and Strict in Edge. Read how Microsoft describes each level and consider what happens to embedded content. | The tracking prevention level affects which trackers are restricted.
    Microsoft Defender SmartScreen | Read Edge’s description of SmartScreen. If Edge warns about a file, verify it through the original publisher before opening anything. | SmartScreen helps warn about suspicious sites and downloads.
    Edge Sleeping Tabs | Check whether Edge can put inactive tabs to sleep. Observe a tab after leaving it idle and notice what happens when you return. | Sleeping tabs can reduce the resources inactive pages use.
    Manage Edge Site Permissions | Review camera or notification permissions for a known site. Find how to change just that site’s permission and test whether the action works. | Permissions can be reviewed per site in Edge.
    Find Edge Downloads | Open the Downloads menu and locate a practice file. Compare opening it from the browser list with opening it from its folder. | The Downloads menu points to files stored on the device.
    Use Web Apps in Edge | On a trusted site that offers an app-style install, inspect the option and check the publisher before deciding whether you need it. | A web app can use its own window while relying on Edge.
    Read a PDF in Edge | Open a public PDF and try zoom and page navigation. Test selecting text in a normal PDF and a scan of a page. | A scan may contain pictures of text without selectable words.
    Update Microsoft Edge | Check About Microsoft Edge for its version and update state. Follow any restart prompt after saving your work. | Edge updates should be checked on the device you actually use.
    Edge Practice Challenge | Compare two sources using a layout you like, save both to Favorites and try Read Aloud. Record which feature helped you most and why. | Pick Edge features that help with your real task.
  `);

  addUnit('Mozilla Firefox', `
    Get Started with Firefox | Find Firefox on Mozilla’s official page or an app store. Open the menu and locate settings, history and the address bar. | Firefox is maintained by Mozilla.
    Firefox and Gecko | Firefox desktop uses Gecko to interpret pages. Compare an ordinary page in Firefox and a Chromium browser. Small differences can reveal browser-specific assumptions. | Testing Firefox covers a different desktop rendering engine.
    Firefox Library | Open the Firefox library or related menus to explore bookmarks, history and downloads. Recover a public page you opened earlier. | Browser tools keep records for different purposes.
    Firefox Bookmarks | Bookmark a public reference, change its title and add it to a folder. Find it through search and through the folder. | A meaningful name makes a bookmark easier to find.
    Firefox Bookmark Backup | In a practice profile, compare an exported bookmarks file with Firefox’s backup and restore options. Read what each tool says it will replace before using it. | Importing and restoring can have different effects on existing bookmarks.
    Firefox Private Browsing | Open a private window and read Firefox’s description. Use a public site and close the window when you finish. | Private windows are useful for a temporary local session.
    Firefox Reader View | Open an article with Reader View available and adjust the text. Compare the article’s headings and links with those on the original page. | Reader View simplifies supported pages for reading.
    Firefox Translations | On a supported language pair, use Firefox Translations and compare the result with the original. Check whether the translation feature is available in your release. | Translation language coverage depends on the browser and release.
    Firefox Shield and Tracking Protection | Open the shield panel on a familiar site and read what Firefox reports. Compare the protection information across two sites. | The shield explains which protections affect the current site.
    Firefox Total Cookie Protection | Mozilla describes Total Cookie Protection as keeping cookies in separate jars for different sites. Draw two jars and explain how separating them can limit tracking. | Separate cookie jars reduce cross-site tracking through shared cookies.
    Firefox HTTPS-Only Mode | Read the HTTPS-Only settings and what happens when a site has no secure connection. Use trusted HTTPS pages for practice. | HTTPS-Only Mode asks Firefox to prefer secure connections.
    Manage Firefox Add-ons | Open Add-ons and Themes to inspect extensions and themes. Check a known extension’s permissions before allowing it on more sites. | Add-ons can change Firefox or read page content.
    Firefox Multi-Account Containers | Mozilla’s optional Containers extension can separate site sessions by container. Read how containers compare with different browser profiles. | Containers can separate site sessions within one Firefox profile.
    Firefox Profiles and Sync | Review Mozilla account sync options and compare them with local profiles. List which items you would and would not want synchronized on a shared device. | Profiles store local choices and sync shares selected data across devices.
    Firefox Troubleshoot Mode | Read the Troubleshoot Mode prompt to learn which customizations it temporarily disables. Compare the same issue in that mode and after a normal restart. | Troubleshoot Mode can help isolate an add-on or customization problem.
    Firefox Page Info and Permissions | Check a trusted site’s permissions in Firefox. Confirm that the camera and microphone controls apply to the intended domain. | Confirm the domain before changing its access.
    View Firefox Downloads | Use the Downloads panel to find a practice file and its folder. Note whether removing the list entry also removes the file in the workflow you use. | Download history and stored files are separate.
    Firefox Developer Tools | Inspect a heading on a page and identify its HTML and CSS rules. Make a temporary change locally and reload to restore the original. | Inspector changes are local to the current page view.
    Update Firefox | Find About Firefox on desktop and review its update status. A package-managed installation may receive updates through its system package manager. | The installation method affects how Firefox updates.
    Firefox Practice Challenge | Save a reading link, compare Reader View and the original, then check the protection shield. Explain one improvement and one trade-off you observed. | A practical comparison helps you choose Firefox settings deliberately.
  `);
  addUnit('Opera GX', `
    Get Started with Opera GX | Open Opera’s official GX page and identify the version for your device. Explore the sidebar, address bar and settings before changing anything. | Check the platform when following Opera GX instructions.
    Explore GX Control | Where GX Control is available, read the descriptions of its resource limiters. Save your work before testing one limiter on a harmless task. | Resource limiters can trade browser speed for more resources elsewhere.
    Use the GX RAM Limiter | Check browser memory while several tabs are open. If you try a RAM limit, observe whether inactive tabs reload more often. | A tight memory cap can change the way tabs stay available.
    Use the GX CPU Limiter | Try a moderate CPU limit if your GX version offers one. Compare a quiet text page with an animation to see which is affected. | CPU limits can slow demanding pages while freeing capacity for other apps.
    Use the GX Network Limiter | Look for a network limit in GX Control. Test with a nonessential download and watch its transfer speed. Restore your preferred setting afterward. | Limiting browser bandwidth can slow its downloads.
    Opera GX Workspaces | Create workspaces for two activities and name them. Move a practice tab between the two areas and verify that you can find it. | Workspaces group tabs by activity.
    Search Open Tabs in GX | Use Opera GX’s tab search if present. Search by a distinct word in a tab title instead of opening duplicate pages. | Tab search helps when icons and titles crowd the tab bar.
    Explore the GX Sidebar | Review which tools appear in the sidebar. Hide an unused shortcut and see whether you can restore it. | Sidebar shortcuts can be adjusted to match your routine.
    Review GX Mods | Opera GX mods can customize the browsing experience. Before applying one, read what it changes and whether it contains sounds, themes or other components. | Review a mod’s changes before enabling it.
    Adjust GX Themes and Sounds | Try a theme or interface sound and compare readability and distractions. Choose a setting you can comfortably use for schoolwork. | Customization can affect usability as well as appearance.
    Try GX Corner | If GX Corner is available, explore its gaming information and identify an external link. Check the destination before opening a store or offer. | A browser feed can link to separate websites and services.
    Use Opera GX Snapshot | Capture a public page with Snapshot if available. Crop out anything you do not want to share and check the final image. | Review a screenshot before sharing it.
    Use Video Popout in GX | Open a supported public video and try the floating player. Move it aside and check whether it covers any controls you still need. | Floating video stays visible while you work in another area.
    Review Opera GX Blocking Settings | Inspect the ad and tracker blocking controls. If a trusted page is broken, check the site-specific settings and change only what is required. | Browser filtering can affect how a page behaves.
    Opera GX Bookmarks and Pinboards | Compare saving a single address with collecting links or notes in a Pinboard if available. Decide which is useful for a research assignment. | Bookmarks and Pinboards organize material in different ways.
    Use GX Flow Carefully | Read Opera’s description of Flow, which can share links and notes between paired devices. Check which device you are pairing and use a public link for practice. | Check the destination device before sending anything through Flow.
    Opera GX Extensions and Updates | Find the installed extensions and the update information. Check that you recognize each installed extension and can identify its publisher. | Extensions and the browser each need their own update checks.
    Opera GX on Mobile and Desktop | Compare the two feature lists on Opera’s official pages. Mark which tools you can actually use on your phone and which require a desktop version. | Mobile and desktop editions can have different features.
    Opera GX Practice Challenge | Set up separate activity workspaces and measure how one resource setting affects a safe page. Record the original setting so you can restore it. | Test one GX setting at a time and keep track of its effect.
  `);

  addUnit('Opera Mini', `
    Get Started with Opera Mini | Find Opera Mini through Opera’s official page or your device’s app store. Open a trusted page and find the mobile tab and downloads controls. | Opera Mini is designed for mobile browsing.
    Why Mobile Data Matters | A phone may count data used over cellular networks toward an allowance. Compare a small article and a long video and predict which transfers more data. | Large media files generally require more data than text.
    Opera Mini Data Savings | Opera Mini offers tools to reduce transferred data. Try a public page with images and look for the savings indicator if your version includes it. | A data-saving estimate describes the transfer, not the page’s reading quality.
    Opera Mini Compression | Compression can reduce how much data reaches your device. Compare the same public image in a data-saving mode and a regular browser. Look for lost detail. | Smaller transfers can involve reduced image detail.
    Compare Opera Mini Savings Modes | Read the descriptions of the modes listed by your version. Try a light article and a more interactive page and compare which loads correctly. | Stronger savings can affect some interactive features.
    Save a Page for Offline Reading | Use Opera Mini’s offline saving feature on a public article. Open it without a connection and check which text and images are available. | A saved page lets you revisit what was downloaded earlier.
    Check Offline Content Freshness | Reopen a saved article and compare it with the live version once connected. Look for updated dates or changed text. | Offline content can become outdated.
    Manage Opera Mini Downloads | Find the download manager and locate a small test file. Check whether it shows progress and where the finished file is stored. | The download manager helps you track files on the phone.
    Check Mobile Download Size | Before downloading a large file, look for its advertised size and your remaining data or storage. Use Wi-Fi if that fits your plan. | File size matters for both mobile data and device storage.
    Work with Opera Mini Tabs | Open two public pages, move between them and close the one you no longer need. Find out whether a recently closed tab can be restored in your version. | Tab controls help you switch tasks on a small screen.
    Use Opera Mini Shortcuts | If quick-access shortcuts are available, save a trusted site you visit often. Give it a recognizable label and confirm the address. | A shortcut can save time when you know the site you want.
    Read Text on a Small Screen | Try portrait and landscape layouts. Check whether larger text or a simpler layout makes the article easier to read. | Readability can change with orientation and text size.
    Opera Mini Ad Blocking | If your version offers blocking controls, read what they do. Compare a safe public page and observe whether embedded sections behave differently. | Blocking can reduce extra content and can affect page behavior.
    Mobile Browser Notifications | Review the notification settings for Opera Mini in both the app and Android. Decide whether you need alerts from a particular category. | App settings and system settings can both affect notifications.
    Mobile Privacy and Permissions | Review Opera Mini’s app permissions using the device settings. Consider why a browser might ask for a camera or storage action at a particular moment. | Review mobile permissions in the context of the action you chose.
    Choose a Browser for a Mobile Form | Test a harmless sample form in Opera Mini and another browser. Compare date pickers, menus and submit buttons before using a real service. | Test required interactions when using a data-saving browser.
    Opera Mini and Interactive Sites | If a tool behaves differently in Opera Mini, compare it in another browser before clearing settings. Record the mode and device used. | Compatibility can vary with the site, browser version and savings mode.
    Update Opera Mini | Open the device’s trusted app store to check for updates. After updating, confirm the settings and saved material you rely on are still available. | App stores provide a normal update route for mobile browsers.
    Opera Mini Practice Challenge | Save a public article for offline use, compare it with its live version and record what happens to its images. Then find the downloads area. | A mobile workflow can combine online research with offline reading.
  `);

  addUnit('How Browsers Load and Run Pages', `
    DNS in Everyday Browsing | DNS helps a browser find an address for a host name. Sketch the lookup before the request reaches the website. | DNS answers where to send a request for a named host.
    HTTP Requests and Responses | A browser sends a request with a method and headers. The server replies with a status, headers and sometimes a body. | HTTP defines how a client and server exchange messages.
    Reading Response Status Codes | Use the Network panel on a harmless page to observe successful requests. Learn the difference between success, redirection, client errors and server errors. | A status code summarizes the server’s response.
    TLS and Browser Trust | HTTPS uses TLS to encrypt traffic and authenticate the host through certificates. Open a trusted site and inspect the certificate information if your browser offers it. | TLS protects traffic and helps identify the host.
    Redirect Chains | A redirect tells the browser to try a different address. In the Network panel, compare the first requested address with the final page address. | The final address can differ from the original link.
    Browser Cache and Freshness | A server can tell the browser how long a response can be reused. Compare two loads in the Network panel and see which resources come from cache. | Caching can reduce repeated transfers.
    Content Types | A response tells the browser what kind of resource it contains. Compare the types of a stylesheet, image and HTML document in the Network panel. | A content type describes the format of the response.
    The Document Object Model | The browser turns HTML into a tree of elements that scripts and tools can inspect. Open the inspector and find a heading inside its parent section. | The DOM represents a page as a tree.
    Styles and the Cascade | Several CSS rules can target the same element. Inspect an element and see which rule wins and which declarations are crossed out. | The cascade resolves competing CSS declarations.
    Layout and Painting | The browser computes sizes and positions, then paints the visible content. Resize a page and observe how text reflows before the pixels are drawn again. | Layout determines geometry and painting draws it.
    Images and Responsive Sources | A site can offer several image sizes and let the browser choose one. Compare the requested image on narrow and wide layouts if the site provides alternatives. | An appropriate image size can reduce transferred data.
    Fonts and Fallbacks | A site can list several fonts in order. If a font is unavailable, the browser uses another. Try finding which font rendered a Bangla or Arabic character. | Fallback fonts help display characters the first font lacks.
    Cookies and Web Storage | Cookies can be included in requests according to their settings. Local storage is read by page scripts and is not automatically sent with each request. | Storage tools differ in how they interact with the server.
    What Makes a Web Origin? | A web origin includes a scheme, host and port. Compare https://example.com and http://example.com, or two localhost addresses with different ports. | Changing any of those three parts can change the origin.
    Same-Origin Rules | Browsers restrict how a script can read information from a different origin. Think about why an unrelated site should not be able to read your private inbox. | Same-origin rules help isolate sites from one another.
    Cross-Origin Resource Sharing | A server can use CORS response headers to allow certain pages to read a response across origins. Examine the error if a practice API declines access. | CORS lets a server declare which other origins may read a response.
    Content Security Policy | A site can limit where scripts and other resources may load from. Find a sample policy and identify which instruction covers scripts. | A content policy can reduce what unauthorized code can load or run.
    Service Workers | A service worker can handle some network requests for its site and serve cached resources. Explore a site that supports offline use and observe what it can still open. | A service worker can make an app partly usable offline.
    Web App Manifests | A manifest can describe an app name, icons and display preferences. Inspect a practice web app’s manifest and compare its launcher icon with the browser tab icon. | A manifest gives the browser metadata for an app experience.
    Sandboxes and Site Isolation | Browsers use process and permission boundaries to limit what a compromised page can reach. Describe why one unsafe tab should have limited access to other tabs. | Isolation limits the effects of a compromised page.
    Video and Audio Codecs | A codec determines how media is encoded and decoded. Compare whether a small public clip plays in two browsers and check its format if one fails. | A familiar file extension does not guarantee every device supports its codec.
    Browsers and Screen Readers | Browsers expose information about headings, buttons and names to assistive tools. Inspect a button’s accessible name and compare it with its visible label. | Meaningful names help people navigate without relying on appearance.
    Right-to-Left and Mixed Text | Text direction affects how words and numbers line up. Compare English and Arabic text in a practice layout and check whether punctuation remains understandable. | Use appropriate text direction so mixed-language content stays readable.
    Web Standards and Compatibility | Web standards describe shared behavior, but support can arrive at different times. Look up one feature and compare its availability across browser versions. | Verify that a feature works where your audience needs it.
    Trace a Web Request | Choose a public page and record its host, first request, final status and one loaded asset. Explain where you would look if that asset failed. | Following a request step by step makes browser problems easier to diagnose.
  `);

  addUnit('Developer Tools and Browser Projects', `
    Open Developer Tools | Open the developer tools in your desktop browser if permitted. Identify the Inspector, Console and Network panel without changing anything. | Developer tools show what the browser is doing.
    Inspect an Element | Select a heading using the page inspector. Find its element name and text in the tree. | The inspector links a visible page element to its HTML.
    Edit a CSS Rule Locally | In the inspector, try a different text color on a safe practice page. Reload to confirm that your temporary edit disappears. | Inspector changes affect your view and do not publish the website.
    Read a Console Error | Open the console on a practice page with an error. Find the message, filename and line number. | A console error often identifies where to start investigating.
    Understand Console Safety | The console can run code with the privileges of the open page. Use your own practice page and avoid pasting scripts sent by strangers. | Code pasted into the console can access information on the current site.
    Use a Breakpoint | Set a breakpoint in a small script that you wrote. Click a button and inspect the value of a variable when execution pauses. | A breakpoint lets you inspect a program while it is paused.
    Read the Network Waterfall | Reload a practice page with the Network panel open. Find which requests start first and which overlap. | The waterfall shows request timing and dependencies.
    Find a Failed Resource | On a test page, use a misspelled image path. Observe the missing image and the corresponding status in the Network panel. | The request details help trace a missing asset.
    Compare Cached and Fresh Loads | Time one normal repeat visit and one test with caching disabled in developer tools. Restore the normal setting after comparing results. | Cached and first-time visits can have different performance.
    Simulate a Slow Connection | Use network throttling on a public or local practice page. Observe how quickly the heading becomes readable and when a large image arrives. | Simulated slow networks reveal what users see while waiting.
    Preview a Phone Screen | Use responsive mode to set a narrow width and inspect your layout. Scroll through menus and forms to find overflow or clipped buttons. | A responsive preview helps find layout problems early.
    Test on a Real Phone | Open the same public test page on a phone. Compare tap targets, keyboard behavior and rotation with the desktop preview. | Emulation helps, and real devices show their actual behavior.
    Inspect Local Storage Safely | View a test site’s storage in developer tools and identify a harmless preference you created. Avoid copying real session tokens. | Storage inspection is useful for testing and can reveal private data.
    Debug an Unresponsive Button | In your own test page, inspect a button that appears clickable. Check whether the code runs and whether an error interrupts it. | Check the element, event and result separately.
    Check Accessibility with the Keyboard | Use Tab, Shift+Tab and Enter to complete a test form. Check that focus is visible and that an error can be reached and understood. | A usable page supports the whole task with a keyboard.
    Inspect an Accessible Name | Find the accessibility information for a button that displays an icon. Check whether the name explains its action when read aloud. | A clear accessible name matters even when the icon is familiar.
    Diagnose Layout Shift | Load a practice page with a slow image. Compare the result when the image dimensions are specified and when they are missing. | Reserving space prevents nearby content from unexpectedly moving.
    Check a Large Download | Sort requests by size and identify the largest file. Ask whether the page needs it immediately or can load a smaller version first. | The largest asset is a useful starting point for optimization.
    Compare Browser Feature Support | Pick a feature from your project and check official compatibility documentation. Try it in at least two browser engines. | A compatibility claim is stronger with documentation and a test.
    Add a Feature Fallback | Create a page that uses an optional feature only when supported. Keep a basic link or form available in every browser. | A fallback keeps the main task available across browsers.
    Test an Offline Page | Save your work, simulate going offline and reload a practice page. Record what still opens and what shows a helpful error. | An offline test shows the difference between cached and network-dependent content.
    Build a Cross-Browser Test Checklist | List a few essential actions such as opening navigation, signing into a test account and submitting a sample form. Run the same steps in each supported browser. | Shared test steps make browser results comparable.
    Write a Minimal Reproduction | Remove unrelated code from a practice page until only the bug remains. Include the steps and version needed to reproduce it. | A small reproduction makes it easier to find the cause of a bug.
    Final Browser Project | Make a short browser guide with a safe setup checklist and a troubleshooting example. Demonstrate the same public page in a desktop and mobile browser and explain your findings. | A useful browser guide combines safe habits, evidence and clear instructions.
  `);

  const questions = [
    ['What does a browser do?', 'Turns web resources into usable pages', 'Only sends email', 'Replaces the internet connection', 'Registers every domain'],
    ['Which part of a URL is example.com?', 'Host', 'Fragment', 'Query', 'Scheme'],
    ['What can help you return to a useful page?', 'A bookmark', 'A screen lock', 'A CPU limiter', 'A certificate warning'],
    ['What should you do when a site shows a certificate warning?', 'Stop and verify the address', 'Enter a password to test it', 'Ignore it on every site', 'Turn off browser updates'],
    ['What can remain after a private browsing session ends?', 'A downloaded file', 'Every private session cookie', 'Every entry in normal browser history', 'The closed window itself'],
    ['What can you check when a browser call cannot hear you?', 'Site microphone permission and selected input', 'The page’s bookmark color', 'The default search engine', 'The print orientation'],
    ['What does localhost normally refer to?', 'The device running the browser', 'The nearest public server', 'A search engine’s servers', 'All devices on the network'],
    ['Which Chrome feature can deactivate unused tabs to free memory?', 'Memory Saver', 'Page Translation', 'Bookmarks', 'Incognito'],
    ['What separates bookmarks and preferences in Chrome?', 'Profiles', 'Zoom settings', 'Print previews', 'Download names'],
    ['Which Edge feature can show two pages side by side?', 'Split Screen', 'SmartScreen', 'InPrivate', 'Read Aloud'],
    ['What can Microsoft Defender SmartScreen warn about?', 'Suspicious sites and downloads', 'Your favorite bookmark name', 'A narrow window', 'Slow typing'],
    ['What engine does desktop Firefox use?', 'Gecko', 'Blink', 'Chromium', 'JavaScript'],
    ['What does Firefox Total Cookie Protection separate?', 'Cookie storage across sites', 'Screen brightness levels', 'Saved PDF pages', 'Downloads by file size'],
    ['Where would you look for resource limiters in Opera GX?', 'GX Control', 'Favorites', 'Print preview', 'Reader View'],
    ['What do Opera GX Workspaces organize?', 'Tabs by activity', 'File permissions by size', 'Passwords by length', 'Screen resolution settings'],
    ['Which requested browser focuses on mobile data savings?', 'Opera Mini', 'Google Chrome', 'Microsoft Edge', 'Mozilla Firefox'],
    ['What is one limitation of a page saved for offline reading?', 'It can become outdated', 'It always updates while offline', 'It removes your browser history', 'It changes the site’s domain'],
    ['Which three parts define an ordinary web origin?', 'Scheme, host and port', 'Path, query and fragment', 'Font, size and color', 'Tab, window and bookmark'],
    ['Which panel helps you find a failed image request?', 'Network', 'Bookmarks', 'Downloads', 'Print Preview'],
    ['How can you make a browser bug easier for someone else to reproduce?', 'Share the simplest example and exact steps', 'Change several settings at once', 'Send your login token', 'Describe only the browser’s color'],
  ];
  QUIZ_BANK.browsers = questions.map(([q, ...a]) => ({ q, a, c: 0 }));
})();
