AIMLABS: JS EDITION
A modern, browser-based aim trainer platform inspired by Aimlabs....a real-live Aim-trainer thats popularly used for aim-training purposes for multiple famous FPS games such as Valorant and CS-go. 
Train your precision, speed, and accuracy with multiple game modes designed to improve your mouse control and reaction time.

📋 Project Title & Description
AIMLABS: JS Edition is a fully functional aim training web application that helps gamers improve their shooting accuracy and reflexes. Built with vanilla JavaScript,
it features a sleek, tactical UI with three distinct training modes, real-time performance tracking, and comprehensive statistics.


✨ Features Implemented
CORE FEATURES:

Three Training Modes:

1)Precision Mode: Single small targets focused on accuracy and reaction time
2)Flick Mode: Long-distance targets emphasizing fast mouse movements
3)Chaos Mode: Multiple simultaneous targets testing speed and control under pressure



Gameplay Features:

3-second countdown before each session
60-second timed gameplay sessions
Dynamic scoring system with reaction time bonuses
Visual hit and miss feedback effects
Real-time HUD displaying score, accuracy, hits, and time remaining

UI/UX Features:

Valorant-inspired dark tactical aesthetic
Smooth animations and transitions
Interactive mode selection cards with hover effects
Comprehensive end-game statistics
Easy navigation between modes and home screen

Technical Features:

Responsive target spawning with intelligent positioning
Efficient rendering using requestAnimationFrame
Clean state management system
Modular code architecture


🛠️ DOM Concepts Used
This project extensively utilizes DOM manipulation and modern web APIs:
DOM Selection & Manipulation

document.getElementById() - Accessing HUD elements and screen containers
document.querySelectorAll() - Selecting all mode cards for event binding
document.createElement() - Dynamically creating targets and visual effects
element.appendChild() - Adding targets and effects to the play area
element.remove() - Cleaning up targets and effects after use

Event Handling

addEventListener('click') - Handling mode selection, target hits, and button clicks
addEventListener('mousemove') - Custom crosshair cursor tracking
event.stopPropagation() - Preventing click events from bubbling to parent elements
Event delegation for efficient click handling

CSS Class Manipulation

classList.add() - Activating screens and visual states
classList.remove() - Hiding screens and resetting states
Dynamic class toggling for smooth transitions

Style Manipulation

element.style.left/top - Positioning targets and cursor dynamically
element.style.width/height - Sizing targets based on game mode
getBoundingClientRect() - Calculating positions for visual effects

Animation & Timing

setTimeout() - Countdown timer and target lifetime management
setInterval() - Game timer countdown
requestAnimationFrame() - Smooth target spawning loop
CSS animations triggered via class names

DOM Traversal

element.parentNode - Checking if elements are still in the DOM
document.body.appendChild() - Adding global effects to the page


🚀 Steps to Run the Project
Method 1: Direct File Opening

Download or copy the index.html file to your computer
Locate the file in your file explorer
Double-click the index.html file
Your default browser will open and run the application

Method 2: Using a Code Editor

Open the index.html file in VS Code, Sublime Text, or any code editor
Use the "Live Server" extension (if available) or right-click and select "Open with Browser"
The application will launch in your browser

SYSTEM REQUIREMENTS:
Modern web browser (Chrome, Firefox, Safari, Edge)
JavaScript enabled
Mouse or trackpad
Screen resolution: 1280x720 or higher recommended


🎮 How to Play:

Select a Mode: Click on any of the three mode cards on the home screen
Prepare: Watch the 3-second countdown
Train: Click targets as they appear within 60 seconds

Hit targets: +100 points (+50 bonus for fast reactions)
Miss shots: -50 points


Review: Check your stats on the end screen
Retry or Return: Choose to play again or select a different mode


🐛 Known Limitations

Desktop Optimized: Best experience on desktop/laptop with a mouse
No Persistence: Scores are not saved between sessions
Single Player: No multiplayer or leaderboard features
Fixed Duration: All modes run for 60 seconds (not customizable in UI)
No Audio: Currently no sound effects or background music


Future Additions:
1) High-score Leaderboard so people can compare their scores
2) new game modes
3) being able to change your Sensitivity (to incorporate for both high-sens and low-sens players)
4) Music/Sound effects
5) seperate modes for Sniper rifles and Shot guns
6) Customisable Cross-hairs
