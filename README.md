<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,2,24&height=240&section=header&text=TopRacer%20Clone&fontSize=58&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=HTML%20%C2%B7%20CSS%20%C2%B7%20GSAP&descSize=20&descAlignY=60" alt="TopRacer Clone"/>

<a href="https://github.com/Sujan-Bhandari07/topracer-clone">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=00E5A0&center=true&vCenter=true&width=760&height=45&lines=A+typing+race+game+clone;Built+with+only+HTML%2C+CSS+and+GSAP;Smooth+animations%2C+zero+frameworks;Type+fast.+Race+faster." alt="Typing animation"/>
</a>

<br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=greensock&logoColor=black)
![No Frameworks](https://img.shields.io/badge/Frameworks-None-16A34A?style=for-the-badge)

<br/>

[About](#about) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Project Structure](#project-structure) · [GSAP Animations](#gsap-animations) · [Roadmap](#roadmap)

</div>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## About

A clone of TopRacer, a typing speed racing game, built with **only HTML, CSS and GSAP**. There is no framework and no build step. GSAP powers the animations, so the interface feels smooth and responsive while you race.

## Features

- Race by typing the given text as fast and accurately as you can
- Animated race track with GSAP
- Smooth transitions between screens
- Responsive layout

> [!NOTE]
> Trim or extend this list to match what your game actually does. Typical additions are a WPM counter, an accuracy score, a countdown, or a results screen.

## Tech Stack

<table>
  <tr>
    <td><b>Structure</b></td>
    <td><img src="https://skillicons.dev/icons?i=html&theme=dark" alt="HTML"/></td>
  </tr>
  <tr>
    <td><b>Styling</b></td>
    <td><img src="https://skillicons.dev/icons?i=css&theme=dark" alt="CSS"/></td>
  </tr>
  <tr>
    <td><b>Animation</b></td>
    <td><img src="https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP" height="40"/></td>
  </tr>
  <tr>
    <td><b>Tools</b></td>
    <td><img src="https://skillicons.dev/icons?i=git,github,vscode&theme=dark" alt="Tools"/></td>
  </tr>
</table>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Sujan-Bhandari07/topracer-clone.git
cd topracer-clone
```

There is nothing to install. Open `index.html` in your browser, or use a local server such as the VS Code Live Server extension.

## Project Structure

```text
topracer-clone/
├── index.html
├── style.css
├── script.js
├── assets/
│   └── images/
└── README.md
```

> [!NOTE]
> Adjust the file names to match your project.

## GSAP Animations

GSAP is loaded from a CDN in `index.html`, before your own script:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="script.js"></script>
```

A simple example of moving a car along the track as progress increases:

```js
function moveCar(progressPercent) {
  gsap.to("#car", {
    x: progressPercent + "%",
    duration: 0.3,
    ease: "power1.out",
  });
}
```

And an entrance animation for the start screen:

```js
gsap.from(".title", { y: -40, opacity: 0, duration: 0.8, ease: "back.out(1.7)" });
```

## Roadmap

- [ ] Add more text passages
- [ ] Difficulty levels
- [ ] Best score saved in the browser
- [ ] Sound effects
- [ ] Mobile keyboard support

## Contributing

Suggestions and improvements are welcome. Fork the repository, create a branch, commit your changes, and open a pull request.

## License

No license has been specified for this repository.

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=14&duration=4000&pause=1500&color=94A3B8&center=true&vCenter=true&width=480&height=30&lines=Type+fast.+Race+faster.;Made+by+Sujan+Bhandari" alt="Footer"/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,2,24&height=110&section=footer&animation=twinkling" alt="Footer wave"/>

</div>