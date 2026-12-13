<p align="center">
  <img src="banner.svg" alt="GitHub Finder banner" width="100%">
</p>

<h1 align="center">GitHub Finder</h1>

<p align="center">Type any GitHub username to see their profile, follower stats, and latest repositories with languages and stars.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/No%20Frameworks-22c55e?style=for-the-badge" alt="No frameworks">
</p>

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><a href="screenshots/home.png"><img src="screenshots/home.png" alt="Home" width="100%"></a><br><sub><b>Home</b></sub></td>
    <td align="center"><a href="screenshots/profile.png"><img src="screenshots/profile.png" alt="Profile result" width="100%"></a><br><sub><b>Profile result</b></sub></td>
  </tr>
  <tr>
    <td align="center"><a href="screenshots/mobile.png"><img src="screenshots/mobile.png" alt="Mobile" width="100%"></a><br><sub><b>Mobile</b></sub></td>
  </tr>
</table>

## ✨ Features

- ✅ Profile card with avatar, bio, location and company
- ✅ Animated stat cards for followers, following and repos
- ✅ Latest repositories with language dots and star counts
- ✅ Friendly errors for "user not found" and rate limits
- ✅ Direct link support: ?user=torvalds opens that profile

## 🛠️ Tech Stack

HTML · CSS · JavaScript (Promise.all) · GitHub REST API

## 🚀 How to Run

```bash
git clone https://github.com/YOUR-USERNAME/github-finder.git
cd github-finder
# open index.html in your browser
```

> No install or build step needed. An internet connection is needed for live data, and the app falls back to sample data if the API cannot be reached.

## 📂 Project Structure

```
github-finder/
├── banner.svg
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## 🧠 What You Learn

- Parallel requests with Promise.all, error handling for 404 and 403, and URL query params.

---

<p align="center">Made with ❤️ by <a href="https://github.com/ayushi857-dev">@ayushi857-dev</a></p>
