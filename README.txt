YOUR TYPEWRITER FILM PORTFOLIO — QUICK SETUP

1. Unzip this folder.
2. Open the folder in Visual Studio Code (File > Open Folder). If you use full Visual Studio, open the folder and edit the HTML/CSS files there.
3. Replace YOUR NAME and YOUR.EMAIL@example.com throughout the HTML files with your details.
4. Add your own images into the assets folder:
   - your-photo.jpg
   - project-1-image.jpg
   - project-2-image.jpg
   - project-3-image.jpg
   You can use different filenames, but then update the matching src="..." in the HTML.
5. Add your YouTube video IDs:
   - Open a YouTube video URL, e.g. https://www.youtube.com/watch?v=AbCd1234
   - The ID is the part after v= (AbCd1234 in this example).
   - In index.html, replace REPLACE_WITH_REEL_VIDEO_ID_1 and REPLACE_WITH_REEL_VIDEO_ID_2.
   - In projects.html, replace REPLACE_WITH_PROJECT_VIDEO_ID_1, _2 and _3.
   - Keep the same ID in the iframe data-youtube and the nearby link data-watch.
6. Edit the film titles, descriptions, project categories and About Me paragraph in the HTML files.
7. Preview index.html in a browser. For a better local preview in VS Code, install the "Live Server" extension, right-click index.html and choose "Open with Live Server".

VIDEO BEHAVIOUR
The project previews attempt to autoplay muted, looped and without controls. Browser settings, YouTube restrictions, and some mobile devices may prevent autoplay. Clicking the video area opens the full YouTube video in a new tab. The YouTube video must allow embedding for the preview to appear.

PUBLISHING
When you are happy with the site, publish the folder using Netlify Drop (https://app.netlify.com/drop) or GitHub Pages. Keep the HTML files and assets folder together.

NOTE
The YouTube preview is muted as requested. Visitors can hear the full film after opening it on YouTube, where they can choose their own sound settings.
