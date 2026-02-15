// --- 1. Matrix Digital Rain Background ---
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()<>{}[]/\\';
const fontSize = 14;
let columns = canvas.width / fontSize;
let drops = [];

function initDrops() {
    columns = canvas.width / fontSize;
    drops = [];
    for (let x = 0; x < columns; x++) { drops[x] = 1; }
}
initDrops();

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'; // Adds slight trail
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0'; 
    ctx.font = fontSize + 'px "Share Tech Mono"';

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 35);
window.addEventListener('resize', () => { resizeCanvas(); initDrops(); });

// --- 2. Interactive Terminal Logic & Boot Sequence ---
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

// Data mappings
const email = "omshriansh16@gmail.com";
const github = "shriansh1625";

const commands = {
                'help': `AVAILABLE COMMANDS:<br>
                        <span class='text-white'>- <b>whoami</b>:</span> View operative profile<br>
                        <span class='text-white'>- <b>skills</b>:</span> List technical arsenal<br>
                        <span class='text-white'>- <b>status</b>:</span> View current deployment prep<br>
                        <span class='text-white'>- <b>projects</b>:</span> Scan database records<br>
                        <span class='text-white'>- <b>nexus</b>:</span> Access flagship AI platform<br>
                        <span class='text-white'>- <b>contact</b>:</span> Establish comm-link<br>
                        <span class='text-white'>- <b>sudo hire</b>:</span> Execute employment protocol<br>
                        <span class='text-white'>- <b>clear</b>:</span> Purge terminal output`,
                
                'whoami': '> Operative: Shriansh Vikram Singh.<br>> Role: Full-Stack AI Engineer & Founder.<br>> Status: Open for deployment.',
                
                'skills': '> LOADED MODULES:<br> <span class="text-cyan-400">AI/ML:</span> Python, LangChain, Streamlit, RAG, Gemini, FAISS, TF.js<br> <span class="text-green-400">CLOUD:</span> AWS (EC2, S3, VPC), Firebase<br> <span class="text-yellow-400">XR/WEB:</span> Unity 3D, Vuforia, React, Flutter, JS, C, C++.',
                
                'status': '> CURRENT DIRECTIVE: Executing intensive 45-day algorithm mastery protocol (Trees, Graphs, Dynamic Programming) for upcoming campus deployments. Target: 300+ LeetCode breaches.',
                
                'projects': '> Records retrieved: SynapSoul-Motion, AR Virtual Tour, AMR-Sentinel, VisionFit AI. Scroll down to decrypt files.',
                
                'nexus': '<span class="text-cyan-400">> ACCESSING NEXUS CORE... Redirecting data flow.</span>',
                
                'contact': `> COMM-LINK ESTABLISHED:<br> 
                           EMAIL: <a href='mailto:${email}' class='text-white hover:underline'>${email}</a><br>
                           GITHUB: <a href='https://github.com/${github}' target='_blank' class='text-white hover:underline'>${github}</a><br>
                           IG: shriansh_16`,
                           
                'sudo hire': '<span class="text-yellow-400 font-bold animate-pulse">> EXCELLENT CHOICE. PLEASE INITIATE CONTACT PROTOCOL VIA EMAIL TO PROCEED WITH ONBOARDING.</span>',
            };
            // Expose a function to global scope for the quick-execute buttons
            window.executeCommand = function(cmd) {
                terminalOutput.innerHTML += `<p class="mt-2"><span class="text-cyan-400 font-bold">recruiter@svs:~$</span> ${cmd}</p>`;
                if (commands[cmd]) {
                    terminalOutput.innerHTML += `<p class="text-gray-300 mt-1">${commands[cmd]}</p>`;
                }
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            };
            const bootLines = [
                "Initializing secure connection...",
                "Bypassing mainframe security protocols... <span class='text-green-500'>[OK]</span>",
                "Loading AI frameworks... <span class='text-cyan-400'>LangChain</span>, <span class='text-cyan-400'>Gemini 1.5</span>",
                "Fetching operative profile: <span class='text-white font-bold'>Shriansh Vikram Singh</span>",
                "Location Data: <span class='text-white'>Noida, Uttar Pradesh, India</span>",
                "System Ready. Type <span class='text-yellow-400'>'help'</span> to view commands."
            ];

let bootLineIndex = 0;
function runBootSequence() {
    if (bootLineIndex < bootLines.length) {
        terminalOutput.innerHTML += `<p>${bootLines[bootLineIndex]}</p>`;
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
        bootLineIndex++;
        setTimeout(runBootSequence, Math.random() * 400 + 200); // Random typing delay
    } else {
        terminalInput.disabled = false;
        terminalInput.focus();
    }
}

// Start Boot Sequence
window.onload = () => {
    terminalInput.disabled = true; // Disable input while booting
    setTimeout(runBootSequence, 500);
};

// Handle User Input
terminalInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const val = this.value.toLowerCase().trim();
        
        // Print user input
        terminalOutput.innerHTML += `<p class="mt-2"><span class="text-cyan-400 font-bold">recruiter@svs:~$</span> ${val}</p>`;
        
        if (val === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (commands[val]) {
            terminalOutput.innerHTML += `<p class="text-gray-300 mt-1">${commands[val]}</p>`;
            
            // Special Actions based on commands
            if (val === 'nexus') {
                setTimeout(() => { document.getElementById('nexus').scrollIntoView({behavior: "smooth"}); }, 800);
            }
            if (val === 'projects') {
                setTimeout(() => { document.getElementById('projects').scrollIntoView({behavior: "smooth"}); }, 800);
            }
        } else if (val !== '') {
            terminalOutput.innerHTML += `<p class="text-red-500 mt-1">> ERR: Command not found: '${val}'. Type 'help' for available commands.</p>`;
        }
        
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
        this.value = '';
    }
});

// Focus terminal easily
document.getElementById('hero').addEventListener('click', () => {
    // Only focus if not selecting text
    if (window.getSelection().toString() === "") {
        terminalInput.focus();
    }
});

// --- 3. GSAP Scroll Animations ---
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.gs-reveal').forEach(function(elem) {
    gsap.fromTo(elem, 
        { autoAlpha: 0, y: 40, rotationX: 5 }, 
        { 
            duration: 0.8, 
            autoAlpha: 1, 
            y: 0, 
            rotationX: 0,
            ease: "power3.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%", 
                toggleActions: "play none none reverse"
            }
        }
    );
});