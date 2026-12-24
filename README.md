<p align="center"><img src="docs/assets/logo.svg" alt="Kids World logo: a small globe with a red ring" width="96"></p>

<h1 align="center">Kids World</h1>

<p align="center">
<img src="docs/readme-assets/price.svg" alt="Price: free">
<img src="docs/readme-assets/ads.svg" alt="Adverts: none">
<img src="docs/readme-assets/accounts.svg" alt="Accounts: none">
<img src="docs/readme-assets/headset.svg" alt="Headset: Oculus Go">
<img src="docs/readme-assets/internet.svg" alt="Works offline">
<img src="docs/readme-assets/version.svg" alt="Newest version">
</p>

<p align="center"><b>Press it. See how it works.</b><br>A free VR play park for your Oculus Go, for ages 13 and up.</p>

<p align="center"><a href="https://backymacky.github.io/kids-world/install.html"><img src="docs/assets/install.svg" alt="Install it from the website" width="420"></a></p>

<p align="center">
<a href="https://backymacky.github.io/kids-world/install.html"><b>Install guide</b></a> ·
<a href="https://backymacky.github.io/kids-world/play/">Try it in the browser</a> ·
<a href="#what-is-inside">What is inside</a> ·
<a href="#tested-and-not-tested">Tested</a> ·
<a href="https://github.com/backyMacky/kids-world/releases/latest">All downloads</a> ·
<a href="https://backymacky.github.io/kids-world/">Website</a>
</p>

<p align="center"><a href="https://backymacky.github.io/kids-world/install.html"><img src="site/img/go-park.jpg" alt="A green dinosaur, a rocket, an elephant with a crown and a rainbow piano, as the Oculus Go shows them" width="880"></a><br><sub>A real picture, taken on an Oculus Go.</sub></p>

Launch the rocket. Make the elephant spray water. Then press an exhibit and find out how a heart beats, where
rain comes from or how a bat finds its dinner. Everything is read aloud, and nothing is for sale.

## Install

<p align="center"><img src="docs/assets/flow.svg" alt="Five steps: developer mode, USB driver, plug in, press Install, play" width="880"></p>

**You need** an Oculus Go, a computer, and a micro-USB cable that carries data.

1. **Turn on developer mode** in Meta's phone app. Once.
2. **Windows only:** add [Meta's USB driver](https://developers.meta.com/horizon/downloads/package/oculus-adb-drivers/). Once.
3. **Plug the headset into your computer.**
4. **Open the [install page](https://backymacky.github.io/kids-world/install.html) in Chrome or Edge and press Install.** Put the headset on and allow USB debugging.
5. **On the headset,** open Library, then Unknown Sources, then Kids World.

Stuck? Meta's app often gets stuck with a Go. The [full guide](https://backymacky.github.io/kids-world/install.html) lists what to try.

<details><summary><b>Other ways to install</b></summary>

| You have | Download | Then |
|---|---|---|
| Windows | [KidsWorld-Go-Windows.zip](https://github.com/backyMacky/kids-world/releases/latest/download/KidsWorld-Go-Windows.zip) | Unzip it and double-click **Install Kids World** |
| Mac or Linux | [KidsWorld-Go-Mac-Linux.zip](https://github.com/backyMacky/kids-world/releases/latest/download/KidsWorld-Go-Mac-Linux.zip) | Unzip it and run `sh install.sh` in that folder |
| SideQuest or adb | [KidsWorld-Go.apk](https://github.com/backyMacky/kids-world/releases/latest/download/KidsWorld-Go.apk) | `adb install -r KidsWorld-Go.apk` |

</details>

**For ages 13 and up**, as the headset's safety guide says. Take a 10 to 15 minute break at least every 30 minutes.

## No Go, or under 13? Play it in the browser

<p align="center"><a href="https://backymacky.github.io/kids-world/play/"><img src="docs/assets/play.svg" alt="Play in your browser" width="380"></a></p>

The same park opens on a computer, tablet or phone, for children of about 4 to 8 with an adult beside them. [For parents and teachers](https://backymacky.github.io/kids-world/grown-ups.html)

## Three presses, one idea

<p align="center"><img src="docs/assets/steps.svg" alt="An exhibit in three presses: the heart squeezes, blood is pushed out, and it comes back round" width="880"></p>

Each press moves a working model on one step, says one short sentence and shows it happen. Ask your child what comes next before the last press.

## What is inside

<p align="center"><img src="docs/assets/inside.svg" alt="12 toys to set off, 36 exhibits, 28 experiments, 28 picture tasks, 8 worlds, 8 films in 360 degrees, 9 studios and 869 spoken lines" width="880"></p>

| Animals, by a lake | Machines, in a harbour | A town of your own |
|---|---|---|
| <a href="https://backymacky.github.io/kids-world/play/#exhibits-5"><img src="site/img/ring-5.jpg" alt="A fish, a bat, an octopus and a spider on stone stands by a lake at sunset" width="280"></a> | <a href="https://backymacky.github.io/kids-world/play/#exhibits-2"><img src="site/img/ring-2.jpg" alt="A seesaw, a pulley and a magnet by a river with a windmill and a water wheel" width="280"></a> | <a href="https://backymacky.github.io/kids-world/play/#build"><img src="site/img/town.jpg" alt="A castle, houses, a pond with ducks and a cow in the building yard" width="280"></a> |

There are also 3D stories, a field guide, films and photos of real places, and [four coloring pages](https://backymacky.github.io/kids-world/coloring.html) to print.
[All topics, a lesson plan and the sources](https://backymacky.github.io/kids-world/grown-ups.html)

## Safe and private

- No ads, purchases, accounts, cookies or tracking. Nothing a child does is saved.
- No outside fonts, scripts or videos. GitHub hosts the website and logs visitors' internet addresses. [Privacy](https://backymacky.github.io/kids-world/privacy.html)
- Sound and movement can be made calmer in the settings of the app.

## How it is made

<p align="center"><img src="docs/assets/how.svg" alt="The app's Java is translated to JavaScript, and your browser builds the 3D models from it" width="880"></p>

The browser version is not a copy that someone keeps up to date. It is the headset's own code, translated. That is
also why it opens fast: your device builds the 3D models itself instead of downloading them.

The paintings were made with AI (Google Gemini and Nano Banana), and the narrator is a computer voice (Piper).
The films and photos are real. [Everyone who made them](https://backymacky.github.io/kids-world/credits.html)

## Tested, and not tested

| What | Result, 24 December 2026 |
|---|---|
| The browser runs the app's own code | Every toy, exhibit and model is compared with the app's Java, number by number. Only a few bits of confetti differ. The browser draws the shapes rounder than the Go can |
| The browser version | Tried in Chrome, on a computer and at phone size. **Not yet tried** in Safari, Firefox or on a real phone or tablet |
| The Install button | 14 checks against a pretend headset passed, such as a pulled cable and a full headset |
| The Oculus Go version | Tested on one real headset. 10 of 10 starts worked, with 60 pictures per second in the play park, the building yard and all six exhibit rings |
| Installing on the Go | The website's installer code put the app on that headset in 26 seconds, over adb. **Not yet tried** through the USB connection of Chrome itself |
| After sleep | An earlier build of 3.0 came back 10 of 10 times. One picture taken just after waking was black, and we do not know why. If you see that, please [tell us](https://github.com/backyMacky/kids-world/issues/new/choose) |
| Whether children learn from it | **Not tested.** It follows published advice, listed on the [page for parents](https://backymacky.github.io/kids-world/grown-ups.html#sources) |

## Help

Something is wrong, or a fact is not right: [open an issue](https://github.com/backyMacky/kids-world/issues/new/choose).
A question or an idea: use the [discussions](https://github.com/backyMacky/kids-world/discussions).
Found a security problem? Use [private reporting](https://github.com/backyMacky/kids-world/security/advisories/new).

<p align="center"><a href="https://buymeacoffee.com/bloombrine"><img src="docs/assets/coffee.svg" alt="Buy the maker a coffee" width="380"></a><br><sub>For grown-ups. It unlocks nothing: everything is already free.</sub></p>

## What is in this repository

| Folder | What |
|---|---|
| `site/` | The website, the browser app's code and the Install button |
| `installers/` | The Windows, Mac and Linux installers |
| `docs/` | Pictures for this page |

The films, voice and paintings are on the [`gh-pages`](https://github.com/backyMacky/kids-world/tree/gh-pages) branch.
[Licences](LICENSE.md): the website and installers are MIT, the app is free to use, and the films keep their makers' terms.

Not connected to or endorsed by Meta, NASA, NOAA, the National Park Service or Google.
