window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "get-started",
    title: "Get Started",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "01",
    description: "Welcome to MRSP-UCC, how robots work, hardware vs. software, safety, breadboard connections, microcontrollers vs. microcomputers, and your first LED checkoff.",
    resources: [
      {"label":"HowStuffWorks: How Robots Work","type":"Article","url":"https://science.howstuffworks.com/robot.htm"},
      {"label":"GeeksforGeeks: Hardware vs Software","type":"Article","url":"https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/"},
      {"label":"Origin-IC: Electronics Safety for Beginners","type":"Safety","url":"https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6"},
      {"label":"Seeed Studio: How to Use a Breadboard","type":"Tutorial","url":"https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/"},
      {"label":"Starter Kit Parts Inventory Checklist","type":"Checklist","jumpLessonId":"gs-3-2"},
      {"label":"Wokwi Free Arduino Simulator (No Kit Needed)","type":"Web Tool","url":"https://wokwi.com/"}
    ],
    modules: [
      {
        id: "gs-m1",
        title: "Module 1: Welcome to MRSP-UCC",
        lessons: [
          {
            id: "gs-1-0",
            code: "1.0",
            title: "Course Overview & How This Roadmap Works",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Welcome to the <strong>Mechatronics and Robotics Society of the Philippines — University of Caloocan City (MRSP-UCC)</strong>! Whether you just joined the College of Engineering or have been curious about building machines since high school, you are in the right place.</p>
                    <p>Robotics can feel intimidating when you open a 300-page textbook or see seniors wiring dozens of cables at once. We designed this <strong>Get Started</strong> course to remove that barrier. Instead of memorizing formulas before touching anything, this roadmap walks you through six structured, self-paced courses—starting right here with the core foundations.</p>
                    <div class="rounded-2xl bg-cream border border-stone-200 p-5 space-y-2.5">
                      <h4 class="font-extrabold text-sm text-ink">What You Will Learn in Get Started</h4>
                      <ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                        <li><strong>Module 1:</strong> How every robot senses, thinks, and acts—and how physical hardware works with software.</li>
                        <li><strong>Module 2:</strong> Lab safety rules, breadboard &amp; jumper wire connections, and microcontrollers vs. microcomputers.</li>
                        <li><strong>Module 3:</strong> Visual guide to common robotics components (LEDs, buzzers, HC-SR04, IR sensors, I2C LCD, servos, and motor drivers) and their pinouts.</li>
                        <li><strong>Module 4:</strong> Software setup, MRSP-UCC club skills, and your first LED circuit checkoff (with a browser simulator option).</li>
                      </ul>
                    </div>
                    <p>Lecture lessons complete automatically when you reach or scroll past the end. Quiz lessons require every question to be correct, while activities are completed manually when you finish them.</p>
                  </div>
                `
          },
          {
            id: "gs-1-1",
            code: "1.1",
            title: "How Every Robot Works",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>At first glance, a LEGO line follower, a competition Sumobot, and a factory robotic arm look completely different. Underneath, however, <a href="https://science.howstuffworks.com/robot.htm" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">every robot is built from the same core building blocks</a>: a <strong>power source</strong>, <strong>sensors</strong>, a <strong>computer/controller</strong>, and <strong>actuators</strong>.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 sm:p-5">
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">The 3-Step Robot Loop</p>
                      <svg viewBox="0 0 640 130" class="w-full h-auto" role="img" aria-label="Sense Think Act robot loop diagram">
                        <rect x="10" y="20" width="170" height="86" rx="14" fill="#141619"/>
                        <text x="95" y="52" text-anchor="middle" fill="#F4C424" font-size="16" font-weight="800">1. SENSE</text>
                        <text x="95" y="74" text-anchor="middle" fill="#E7E5E4" font-size="11">Ultrasonic, IR, Color</text>
                        <text x="95" y="90" text-anchor="middle" fill="#A8A29E" font-size="10">Reads the environment</text>

                        <path d="M186 63 L222 63" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="222,57 234,63 222,69" fill="#141619"/>

                        <rect x="235" y="20" width="170" height="86" rx="14" fill="#F4C424"/>
                        <text x="320" y="52" text-anchor="middle" fill="#141619" font-size="16" font-weight="800">2. THINK</text>
                        <text x="320" y="74" text-anchor="middle" fill="#141619" font-size="11">Arduino / SPIKE / Pi</text>
                        <text x="320" y="90" text-anchor="middle" fill="#44403C" font-size="10">Runs your code logic</text>

                        <path d="M411 63 L447 63" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="447,57 459,63 447,69" fill="#141619"/>

                        <rect x="460" y="20" width="170" height="86" rx="14" fill="#FFFFFF" stroke="#D6D3D1" stroke-width="2"/>
                        <text x="545" y="52" text-anchor="middle" fill="#141619" font-size="16" font-weight="800">3. ACT</text>
                        <text x="545" y="74" text-anchor="middle" fill="#44403C" font-size="11">Motors, Servos, LEDs</text>
                        <text x="545" y="90" text-anchor="middle" fill="#78716C" font-size="10">Moves or shows output</text>
                      </svg>
                    </div>

                    <div class="space-y-3">
                      <h4 class="font-extrabold text-base text-ink">1. Power Source</h4>
                      <p>Robots need energy to move. Mobile club robots usually run on <strong>AA batteries or Li-Ion battery packs</strong>, while stationary or desktop prototypes can draw power directly from a USB cable or wall adapter.</p>

                      <h4 class="font-extrabold text-base text-ink">2. Sensors (Input)</h4>
                      <p>Sensors give a robot awareness of its surroundings. Ultrasonic sensors measure distance using sound waves, infrared (IR) sensors detect black lines on white tracks, and pressure or touch sensors tell a robotic gripper how tightly it is holding an object.</p>

                      <h4 class="font-extrabold text-base text-ink">3. Actuators &amp; End Effectors (Output)</h4>
                      <p>All robots have movable parts driven by <strong>actuators</strong>—usually electric DC motors, stepper motors, or servo motors wired to electrical circuits. Whatever tool is attached to the end (wheels, a Sumobot scoop, or a robotic claw) is called the <strong>end effector</strong>.</p>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-1-2",
            code: "1.2",
            title: "Hardware vs. Software: What Each Role Does",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Every robotic system depends on two halves working together: <strong>hardware</strong> and <strong>software</strong>. As explained in <a href="https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">GeeksforGeeks: Hardware vs. Software</a>, hardware cannot perform any task without software instructions, and software cannot execute without physical hardware to run on.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-ink text-gold">
                          <tr>
                            <th class="px-4 py-3 font-bold">Feature</th>
                            <th class="px-4 py-3 font-bold">Hardware</th>
                            <th class="px-4 py-3 font-bold">Software</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">What it is</td>
                            <td class="px-4 py-3">Physical parts you can touch (chassis, motors, sensors, Arduino, wires).</td>
                            <td class="px-4 py-3">Intangible programs and step-by-step instructions written in code.</td>
                          </tr>
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">How it's made</td>
                            <td class="px-4 py-3">Manufactured, 3D-printed, laser-cut, or wired together.</td>
                            <td class="px-4 py-3">Developed using programming languages (C++, Python, Scratch).</td>
                          </tr>
                          <tr>
                            <td class="px-4 py-3 font-semibold text-ink">Wear &amp; issues</td>
                            <td class="px-4 py-3">Wears out over time, can loosen, overheat, or break on impact.</td>
                            <td class="px-4 py-3">Does not wear out physically, but can have logic bugs or glitches.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="space-y-2">
                      <h4 class="font-extrabold text-base text-ink">Where Firmware Fits In</h4>
                      <p>In robotics, you'll also hear the word <strong>firmware</strong>. Firmware is software embedded directly onto a hardware chip (like the code you upload to an Arduino or micro:bit) so the robot remembers its instructions even after you unplug it from your laptop.</p>
                    </div>
                  </div>
                `
          }
        ]
      },
      {
        id: "gs-m2",
        title: "Module 2: Workshop Safety & Visual Hardware Guide",
        lessons: [
          {
            id: "gs-2-0",
            code: "2.0",
            title: "Safety Rules",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Working with low-voltage robotics kits (5V to 12V) is very safe when you follow basic lab habits—but careless wiring can still burn out expensive sensors, short-circuit batteries, or cause small burns. Following standard <a href="https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">electronics safety practices</a> keeps both you and our club gear intact.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">1. Always Disconnect Power First</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Never plug, unplug, or adjust jumper wires while a USB cable or battery pack is connected. Power down first, wire second, then power up.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">2. Double-Check Polarity (VCC &amp; GND)</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Reversing positive (<strong>VCC / 5V</strong>) and negative (<strong>GND</strong>) can overheat and permanently damage microcontrollers and sensors.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">3. Keep Your Workspace Dry &amp; Clear</h4>
                        <p class="text-xs sm:text-sm text-stone-600">No open water bottles near circuits, remove loose metal watches/rings, and keep spare wire clippings off the table so they don't short-circuit exposed pins.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">4. Wheels Up &amp; Heat Check</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Prop your robot on a block during motor tests so it doesn't launch off the desk. If anything ever smells hot or feels warm, unplug power immediately.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-1",
            code: "2.1",
            title: "Connections",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Before soldering anything permanently, robotics builders prototype on a <strong>solderless breadboard</strong>. As covered in <a href="https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">Seeed Studio's Breadboard Guide</a>, hidden metal clips underneath the plastic holes connect specific rows and columns together so you can plug components in and rearrange them in seconds.</p>

                    <div class="rounded-2xl bg-white border border-stone-200 p-4">
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                        <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2 text-center">
                          <img src="/assets/components/breadboard.jpg" alt="Solderless Breadboard" class="w-full h-36 object-contain mx-auto rounded-lg" loading="lazy" decoding="async">
                          <p class="text-[11px] font-bold text-ink mt-1.5">Solderless Breadboard</p>
                        </div>
                        <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2 text-center">
                          <img src="/assets/components/jumper-wires.jpg" alt="Jumper Wires M-M M-F F-F" class="w-full h-36 object-contain mx-auto rounded-lg" loading="lazy" decoding="async">
                          <p class="text-[11px] font-bold text-ink mt-1.5">Jumper Wires (M-M / M-F / F-F)</p>
                        </div>
                      </div>
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Visual Diagram: Breadboard Strips, LED Polarity &amp; Jumper Pins</p>
                      <svg viewBox="0 0 640 190" class="w-full h-auto" role="img" aria-label="Breadboard internal connections and LED polarity diagram">
                        <rect x="10" y="15" width="380" height="160" rx="12" fill="#FAF9F5" stroke="#D6D3D1" stroke-width="2"/>
                        <line x1="28" y1="36" x2="372" y2="36" stroke="#DC2626" stroke-width="3" stroke-dasharray="6,4"/>
                        <text x="18" y="40" fill="#DC2626" font-size="12" font-weight="800">+</text>
                        <line x1="28" y1="54" x2="372" y2="54" stroke="#2563EB" stroke-width="3" stroke-dasharray="6,4"/>
                        <text x="18" y="58" fill="#2563EB" font-size="12" font-weight="800">-</text>
                        <text x="200" y="28" text-anchor="middle" fill="#57534E" font-size="10" font-weight="700">Power Rails: Connected LENGTHWISE (left to right)</text>

                        <rect x="24" y="92" width="352" height="10" rx="3" fill="#E7E5E4"/>
                        <text x="200" y="100" text-anchor="middle" fill="#78716C" font-size="8" font-weight="700">CENTER GAP (separates top &amp; bottom)</text>

                        <g stroke="#16A34A" stroke-width="4" stroke-linecap="round">
                          <line x1="60" y1="68" x2="60" y2="86"/>
                          <line x1="90" y1="68" x2="90" y2="86"/>
                          <line x1="120" y1="68" x2="120" y2="86"/>
                          <line x1="150" y1="68" x2="150" y2="86"/>
                          <line x1="60" y1="108" x2="60" y2="128"/>
                          <line x1="90" y1="108" x2="90" y2="128"/>
                          <line x1="120" y1="108" x2="120" y2="128"/>
                          <line x1="150" y1="108" x2="150" y2="128"/>
                        </g>
                        <text x="275" y="122" text-anchor="middle" fill="#15803D" font-size="10" font-weight="700">Green strips = 5 holes connected</text>
                        <text x="275" y="135" text-anchor="middle" fill="#57534E" font-size="9">Plug parts across different columns!</text>

                        <line x1="28" y1="154" x2="372" y2="154" stroke="#141619" stroke-width="2" stroke-dasharray="4,4"/>
                        <text x="200" y="168" text-anchor="middle" fill="#57534E" font-size="9">Bottom Power Rail (- = GND)</text>

                        <rect x="410" y="15" width="220" height="160" rx="12" fill="#141619"/>
                        <text x="520" y="38" text-anchor="middle" fill="#F4C424" font-size="12" font-weight="800">LED &amp; Jumper Pins</text>
                        <path d="M475 82 C475 62, 505 62, 505 82 L505 92 L475 92 Z" fill="#EF4444"/>
                        <line x1="482" y1="92" x2="482" y2="132" stroke="#F4C424" stroke-width="3"/>
                        <line x1="498" y1="92" x2="498" y2="118" stroke="#A8A29E" stroke-width="3"/>
                        <text x="455" y="128" fill="#F4C424" font-size="9" font-weight="700">+ Long</text>
                        <text x="512" y="116" fill="#D6D3D1" font-size="9" font-weight="700">- Short</text>
                        <text x="520" y="152" text-anchor="middle" fill="#E7E5E4" font-size="9">Male = Pin out | Female = Socket hole</text>
                        <text x="520" y="165" text-anchor="middle" fill="#A8A29E" font-size="9">Long LED leg -> Pin + 220Ω | Short -> GND</text>
                      </svg>
                    </div>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2.5">
                      <h4 class="text-xs font-bold uppercase tracking-wider text-stone-500">Essential Wiring Terms</h4>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">VCC / 5V (Power In):</span>
                          <span class="text-stone-600"> Voltage Common Collector—the "+" wire that delivers electrical power to a sensor or LED.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">GND (Ground):</span>
                          <span class="text-stone-600"> The "-" return path back to the power source. Electricity requires a closed loop from VCC back to GND to flow.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">220Ω Resistor:</span>
                          <span class="text-stone-600"> Limits electrical current so an LED shines safely without burning out.</span>
                        </div>
                        <div class="bg-white rounded-xl p-3 border border-stone-200/80">
                          <span class="font-bold text-ink">M-M, M-F &amp; F-F Jumpers:</span>
                          <span class="text-stone-600"> <strong>Male (M)</strong> has a metal pin sticking out; <strong>Female (F)</strong> has a socket that slides onto header pins.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-2",
            code: "2.2",
            title: "Microcontrollers and Microcomputers",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Every robot needs a digital brain, and in robotics you will work with two main categories: <strong>microcontrollers (MCUs)</strong> and <strong>microcomputers (SBCs — Single-Board Computers)</strong>. Knowing the difference helps you pick the right board for every build.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="/assets/components/arduino-uno.png" alt="Arduino Uno" class="w-full h-28 object-contain mx-auto" loading="lazy" decoding="async">
                        <p class="text-[11px] font-bold text-ink mt-1.5">Arduino Uno (MCU)</p>
                      </div>
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="/assets/components/esp32.jpg" alt="ESP32 Board" class="w-full h-28 object-contain mx-auto" loading="lazy" decoding="async">
                        <p class="text-[11px] font-bold text-ink mt-1.5">ESP32 Wi-Fi/BT (MCU)</p>
                      </div>
                      <div class="rounded-xl overflow-hidden border border-stone-200 bg-cream p-2.5 text-center">
                        <img src="/assets/components/raspberry-pi.jpg" alt="Raspberry Pi" class="w-full h-28 object-contain mx-auto" loading="lazy" decoding="async">
                        <p class="text-[11px] font-bold text-ink mt-1.5">Raspberry Pi (SBC)</p>
                      </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2">
                        <h4 class="font-extrabold text-ink">Microcontrollers (MCUs)</h4>
                        <p class="text-xs sm:text-sm text-stone-600">Dedicated chips built to run <strong>one program in a fast, real-time loop</strong>. They have no desktop operating system—they boot in milliseconds and talk directly to sensors and motors.</p>
                        <ul class="list-disc pl-5 text-xs text-stone-700 space-y-1 pt-1">
                          <li><strong>Arduino Uno / Nano:</strong> The classic beginner board (C++), ideal for line followers, Sumobots, and breadboard prototypes.</li>
                          <li><strong>ESP32:</strong> Faster than Arduino with built-in <strong>Wi-Fi &amp; Bluetooth</strong> for wireless RC bots and IoT telemetry.</li>
                          <li><strong>BBC micro:bit (Felta AISTEAM):</strong> Beginner-friendly board with built-in 5x5 LEDs, buttons, and block/AI coding.</li>
                          <li><strong>LEGO SPIKE Prime Hub:</strong> Plug-and-play educational hub with Scratch blocks and built-in gyro.</li>
                          <li><strong>VEX Robotics (VEX IQ / VEX V5 Brain):</strong> Competition-grade robotics brain programmed in VEXcode (Blocks, Python, or C++) with smart motor &amp; sensor ports—great to know for national/international tournaments.</li>
                        </ul>
                      </div>

                      <div class="rounded-2xl bg-ink text-white p-4 space-y-2">
                        <h4 class="font-extrabold text-gold">Microcomputers (SBCs)</h4>
                        <p class="text-xs sm:text-sm text-stone-300">Full miniature computers with a CPU, RAM, HDMI, and USB ports that run an operating system like <strong>Linux (Raspberry Pi OS)</strong>. They handle heavy tasks that microcontrollers cannot.</p>
                        <ul class="list-disc pl-5 text-xs text-stone-300 space-y-1 pt-1">
                          <li><strong>Raspberry Pi (4 / 5 / Zero):</strong> Runs Python, OpenCV camera vision, AI object detection, and ROS (Robot Operating System).</li>
                          <li><strong>NVIDIA Jetson Nano:</strong> GPU-powered microcomputer used in advanced autonomous cars and real-time neural networks.</li>
                          <li><strong>Hybrid Robots:</strong> Competition robots often pair a <em>Raspberry Pi</em> (vision &amp; strategy) with an <em>Arduino</em> (fast motor control).</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-2-3",
            code: "2.3",
            title: "Quick Check: Safety & Wiring Mini-Quiz",
            summary: "Test your understanding of Module 2 before moving on to software setup and your first circuit checkoff:",
            quiz: [
              {
                "q": "1. Which wire is the return path back to the power source (-)?",
                "options": [
                  "VCC (5V)",
                  "GND (Ground)",
                  "SDA"
                ],
                "answerIndex": 1,
                "feedback": "Correct! GND (Ground) completes the electrical loop back to the board."
              },
              {
                "q": "2. What should you ALWAYS do before changing jumper wires on a breadboard?",
                "options": [
                  "Keep the battery plugged in",
                  "Unplug USB and battery power first",
                  "Touch the microcontroller chip"
                ],
                "answerIndex": 1,
                "feedback": "Correct! Unplugging power first prevents accidental short circuits."
              },
              {
                "q": "3. Which board is a full microcomputer capable of running Linux and OpenCV?",
                "options": [
                  "Arduino Uno",
                  "Raspberry Pi",
                  "ESP32"
                ],
                "answerIndex": 1,
                "feedback": "Correct! A Raspberry Pi runs a full operating system, while Arduino and ESP32 are microcontrollers."
              }
            ]
          }
        ]
      },
      {
        id: "gs-m3",
        title: "Module 3: Common Robotics Components & Pinouts",
        lessons: [
          {
            id: "gs-4-0",
            code: "3.0",
            title: "Output Parts: LEDs, Resistors, Buzzers & Pushbuttons",
            summary: "Use LEDs and buzzers to tell people what your robot is doing. A resistor protects the LED, and a pushbutton lets a person send a command to the robot. The connections below are examples for one component circuit at a time on an Arduino Uno R3.",
            components: [
              {
                name: "LED (Light-Emitting Diode)",
                photo: "led.png",
                description: "An LED is a tiny light you can turn on from your code. A robot might light one to show it is ready. The LED lights only when current flows in the right direction.",
                pins: [
                  ["Anode (+), usually the long leg", "Lets current enter the LED.", "D8 through a 220 Ω resistor."],
                  ["Cathode (−), usually the short leg", "Lets current leave the LED. The flat edge of the case usually marks this side.", "GND."]
                ],
                note: "Always put the 220 Ω resistor in the same single path as the LED. It limits current that could otherwise damage the LED or the Arduino output pin."
              },
              {
                name: "220 Ω Resistor",
                photo: "resistor.jpg",
                description: "A resistor limits the amount of electrical current that can flow. Think of it as narrowing a hose to reduce the flow. A 220 Ω resistor is a common choice when lighting a small indicator LED from an Uno.",
                pins: [
                  ["Lead 1 (either end)", "One end of the current-limiting path.", "D8 in the LED circuit above."],
                  ["Lead 2 (opposite end)", "Other end of the same path.", "The LED anode. The LED cathode then goes to Uno GND."]
                ],
                note: "The resistor works in either direction. Put its leads on different connected strips of the breadboard so current has to travel through the resistor."
              },
              {
                name: "Active and Passive Buzzers",
                photo: "buzzer.jpg",
                description: "A buzzer lets your robot make a sound, like a warning beep. An active buzzer has a built-in sound circuit and beeps at a fixed pitch when powered. A passive buzzer needs a rapidly changing signal. Use Arduino’s tone() function with a suitable passive piezo buzzer to pick the pitch.",
                pins: [
                  ["Active +", "Receives steady power while the buzzer should sound.", "For a 5 V model, use a switched 5 V supply through a suitable transistor driver controlled by D8."],
                  ["Active −", "Returns current to ground when switched on.", "The transistor’s switched side for a low-side driver. Tie driver ground to Uno GND."],
                  ["Passive + / signal", "Receives the repeating signal that sets the pitch.", "D8 with tone() for a low-current piezo element that the GPIO can drive. Use a suitable driver for a higher-current part."],
                  ["Passive − / return", "Ground reference in the direct-drive piezo example.", "GND for direct drive. For a driven buzzer, follow the driver wiring."]
                ],
                note: "Check the buzzer’s markings, voltage and current rating first. A board with three pins may have separate VCC, GND and signal pins. Follow the labels and specifications on your module."
              },
              {
                name: "4-Leg Pushbutton",
                photo: "pushbutton.png",
                description: "A pushbutton is a switch that stays closed only while you hold it down. A robot could use one to start a program. The four legs form two pairs, and pressing the button joins the two pairs.",
                pins: [
                  ["A1 (one leg of pair A)", "Reads the switch state. INPUT_PULLUP keeps it HIGH while the switch is open.", "D2, configured as INPUT_PULLUP."],
                  ["A2 (other leg of pair A)", "Always connected internally to A1.", "Leave free, or use this leg instead of A1."],
                  ["B1 (one leg of pair B)", "Brings the input to LOW when the button is pressed.", "GND."],
                  ["B2 (other leg of pair B)", "Always connected internally to B1.", "Leave free, or use this leg instead of B1."]
                ],
                note: "With power off, use a multimeter in continuity mode to find the two pairs. Put the button across the breadboard’s center gap and wire one leg from each pair. Wiring both leads to the same pair gives a constant LOW."
              }
            ]
          },
          {
            id: "gs-4-1",
            code: "3.1",
            title: "Sensors: HC-SR04 Ultrasonic & IR Line Sensor",
            summary: "Sensors let a robot react to its surroundings. The HC-SR04 measures distance. An infrared sensor detects reflected light, which can help find an obstacle or follow a line.",
            components: [
              {
                name: "HC-SR04 Ultrasonic Sensor",
                photo: "hc-sr04.png",
                description: "The sensor sends out a sound too high for people to hear and listens for the echo. The Arduino measures the round-trip time to estimate how far away an object is, like an echo in a large room.",
                pins: [
                  ["VCC", "Powers the standard 5 V HC-SR04.", "5V."],
                  ["TRIG", "Receives a short pulse to start a measurement.", "D9 as an output."],
                  ["ECHO", "Sends back a pulse whose length represents the sound’s round-trip time.", "D10 as an input on the 5 V Uno."],
                  ["GND", "Ground reference and power return.", "GND."]
                ],
                note: "Start with a flat, hard target facing the sensor, at least 2 cm away. Cloth can absorb sound and an angled surface can bounce it away, so allow for a missing echo."
              },
              {
                name: "IR Line / Obstacle Sensor",
                photo: "ir-sensor.jpg",
                description: "The sensor shines invisible infrared light and looks for the light that bounces back. A downward-facing line sensor can tell dark tape from a lighter floor. A forward-facing obstacle module can react when a nearby object reflects enough light.",
                pins: [
                  ["VCC", "Powers the sensor.", "5V if your module is rated for 5 V."],
                  ["GND", "Ground reference and power return.", "GND."],
                  ["OUT / DO", "Switches HIGH or LOW when reflected light crosses the set level.", "D2 as an input. Test which state means detection on your board."],
                  ["AO (if present)", "Sends an analog signal that changes with the amount of reflected light.", "A0 if you want to measure the strength with analogRead()."]
                ],
                note: "Set the sensor at its actual working height or distance. Test it on the target and the background, then turn the blue potentiometer a little at a time until the indicator or digital reading consistently switches between them."
              }
            ]
          },
          {
            id: "gs-4-2",
            code: "3.2",
            title: "Displays & Actuators: I2C LCD, Servos & L298N",
            summary: "A display shows what the robot knows. A servo moves a part to a set position, and a motor driver lets the Arduino control motors using a separate power source.",
            components: [
              {
                name: "16×2 I2C LCD",
                photo: "i2c-lcd.jpg",
                description: "This small screen shows two lines of up to 16 characters each. Use it for a distance reading or a message like Ready. The I2C adapter on the back lets the Arduino talk to the display using just two communication wires.",
                pins: [
                  ["GND", "Power return and shared ground.", "GND."],
                  ["VCC", "Powers a typical 5 V LCD and its adapter.", "5V on a 5 V module."],
                  ["SDA", "Carries the text and other data.", "A4 or the Uno R3 pin labeled SDA."],
                  ["SCL", "Carries the timing signal for the data.", "A5 or the Uno R3 pin labeled SCL."]
                ],
                note: "If the backlight turns on but no text appears, adjust the contrast screw slowly. If the screen is still blank, use an I2C scanner sketch to check the address and match it in your code."
              },
              {
                name: "Servo Motor (SG90 / MG996R)",
                photo: "servo-motor.jpg",
                description: "A standard positional servo turns its arm to a position you request and tries to hold it there. Use one to open a gripper or point a sensor. The SG90 is a small servo, while the MG996R is larger and typically needs more current.",
                pins: [
                  ["Signal (often orange, yellow or white)", "Receives the control pulses that tell it where to turn.", "D9 in a sketch using the Arduino Servo library."],
                  ["Power + (usually red)", "Supplies current to the motor inside the servo.", "Use the positive terminal of a regulated external supply sized for the servo’s voltage and current."],
                  ["Ground (usually brown or black)", "Returns motor current and provides the reference for control pulses.", "Connect to the external supply negative and Uno GND."]
                ],
                note: "Check your servo’s wire order and voltage rating. A moving or stalled servo can draw enough current to reset an Uno, especially with the MG996R. Use the separate supply and keep the grounds connected."
              },
              {
                name: "L298N Motor Driver",
                photo: "l298n.jpg",
                description: "This board lets a small Arduino signal control the much larger current a DC motor needs. It can run two motors independently, reverse each motor and adjust speed. A two-wheel robot can use it to drive and steer.",
                pins: [
                  ["VS / +12V", "Motor power input. The label is not a required supply voltage.", "External motor supply positive. Size it for both the module and motors."],
                  ["GND", "Shared ground for the driver, motor supply and control signals.", "External supply negative and Uno GND."],
                  ["+5V", "Logic power terminal. On common modules it is an output with 5V-EN fitted and an input with it removed.", "Leave disconnected from the Uno when it is an output. With the jumper removed, supply regulated 5 V per the module documentation and share ground."],
                  ["5V-EN jumper", "Selects whether the board’s onboard 5 V regulator is used.", "No Uno wire. Set the jumper according to your module’s supply limits."],
                  ["ENA", "Enables motor A. PWM pulses let the code vary its speed.", "D5 for speed control. Remove the ENA jumper before wiring D5."],
                  ["IN1", "First direction signal for motor A.", "D7 as an output."],
                  ["IN2", "Second direction signal for motor A.", "D8 as an output."],
                  ["OUT1", "First power terminal for motor A.", "One lead of motor A."],
                  ["OUT2", "Second power terminal for motor A.", "The other lead of motor A."],
                  ["ENB", "Enables motor B and accepts PWM for speed control.", "D6 for speed control. Remove the ENB jumper before wiring D6."],
                  ["IN3", "First direction signal for motor B.", "D11 as an output."],
                  ["IN4", "Second direction signal for motor B.", "D12 as an output."],
                  ["OUT3", "First power terminal for motor B.", "One lead of motor B."],
                  ["OUT4", "Second power terminal for motor B.", "The other lead of motor B."]
                ],
                note: "Keep both motor leads on the driver outputs. Starting or stalled motors draw far more current than an Uno pin can supply and can damage the board. Check each motor’s stall current against the driver’s limits before connecting power."
              }
            ]
          },
          {
            id: "gs-4-3",
            code: "3.3",
            title: "Quick Check: Component & Pinout Quiz",
            summary: "Test whether you can match each common robotics component to its job and pins:",
            quiz: [
              {
                "q": "1. Which 4 pins are on the back of a 16x2 I2C LCD module?",
                "options": [
                  "VCC, TRIG, ECHO, GND",
                  "GND, VCC, SDA, SCL",
                  "M1, M2, ENA, ENB"
                ],
                "answerIndex": 1,
                "feedback": "Correct! I2C uses GND, VCC, SDA (A4 on Uno), and SCL (A5 on Uno)."
              },
              {
                "q": "2. Why do we need an L298N Motor Driver instead of plugging DC motors straight into Arduino pins?",
                "options": [
                  "DC motors pull too much current and can burn out Arduino pins",
                  "Arduino pins only output sound",
                  "L298N makes the robot lighter"
                ],
                "answerIndex": 0,
                "feedback": "Correct! Motor drivers safely handle high battery current for motors."
              },
              {
                "q": "3. On a 3-wire Servo Motor, which color wire is usually GND (-)?",
                "options": [
                  "Orange / Yellow",
                  "Red",
                  "Brown / Black"
                ],
                "answerIndex": 2,
                "feedback": "Correct! Brown or black usually marks ground. Red is power, and orange or yellow usually carries the control signal."
              }
            ]
          }
        ]
      },
      {
        id: "gs-m4",
        title: "Module 4: Software Setup, Club Skills & Checkoff",
        lessons: [
          {
            id: "gs-3-0",
            code: "4.0",
            title: "Software, Drivers & COM Ports Explained",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Before your laptop can send code to a robot, it needs two things: an <strong>IDE (Integrated Development Environment)</strong> where you write code, and—for boards like Arduino—a <strong>USB Driver</strong> so your operating system recognizes the board.</p>
                    <p>When you plug in an Arduino, it appears in the Arduino IDE under a numbered <strong>COM Port</strong> (such as <code class="px-1.5 py-0.5 rounded bg-stone-100 text-xs font-mono">COM3</code> on Windows or <code class="px-1.5 py-0.5 rounded bg-stone-100 text-xs font-mono">/dev/ttyUSB0</code> on Linux). Many affordable Arduino clones use a <strong>CH340</strong> USB chip; if your port doesn't show up, installing the CH340 driver fixes it immediately.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-cream text-ink border-b border-stone-200">
                          <tr>
                            <th class="px-4 py-2.5 font-bold">Course</th>
                            <th class="px-4 py-2.5 font-bold">Software / Tool Needed</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr><td class="px-4 py-2.5 font-semibold">C++ for Beginners</td><td class="px-4 py-2.5">Arduino IDE (+ CH340 driver if using a clone board)</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">Python for Beginners</td><td class="px-4 py-2.5">Python 3 + Visual Studio Code</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">SPIKE Prime</td><td class="px-4 py-2.5">LEGO Education SPIKE App</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">AutoCAD for Beginners</td><td class="px-4 py-2.5">Autodesk AutoCAD (free Student License)</td></tr>
                          <tr><td class="px-4 py-2.5 font-semibold">Felta: AI Steam 101S</td><td class="px-4 py-2.5">AIcode Desktop Software</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-3-1",
            code: "4.1",
            title: "Skills You Will Gain in MRSP-UCC",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A great robotics builder isn't limited to just one narrow task. As you move through MRSP-UCC's workshops and roadmap courses, you will develop a complete set of real-world engineering skills across hardware, software, and teamwork:</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Robotics &amp; Mechatronics</h4>
                        <p class="text-xs text-stone-600">Integrating sensors, actuators, drivetrains, and microcontrollers into complete working machines.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Automation &amp; Control</h4>
                        <p class="text-xs text-stone-600">Programming autonomous decision loops, line-following logic, obstacle avoidance, and PID tuning.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Technicals &amp; Electronics</h4>
                        <p class="text-xs text-stone-600">Breadboard prototyping, circuit debugging, multimeter testing, soldering, and safe battery management.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Design (2D &amp; 3D CAD)</h4>
                        <p class="text-xs text-stone-600">Drafting custom chassis plates, brackets, and mounts for laser cutting and 3D printing.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Embedded Programming &amp; AI</h4>
                        <p class="text-xs text-stone-600">Writing firmware in blocks, C++, and Python—and using AI cameras for color and object tracking.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Documentation &amp; Competition Prep</h4>
                        <p class="text-xs text-stone-600">Troubleshooting under time pressure, collaborating in build teams, and maintaining clean project logs.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "gs-3-2",
            type: "activity",
            code: "4.2",
            title: "Activity: Your First LED Circuit & Kit Checkoff",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Before finishing <strong>Get Started</strong>, let's build the "Hello World" of robotics: blinking an external LED safely! Why do we need a <strong>220Ω resistor</strong>? An Arduino pin outputs 5V, which pushes too much electrical current through a bare LED and can burn it out. Placing a 220Ω resistor in series acts like a current speed bump.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2 text-xs sm:text-sm">
                      <h4 class="font-extrabold text-ink">Step-by-Step Wiring Guide</h4>
                      <ol class="list-decimal pl-5 space-y-1.5 text-stone-700">
                        <li>Unplug your USB cable so the board has zero power.</li>
                        <li>Plug the LED into two different columns on your breadboard (remember: <strong>Long leg = + Anode</strong>, <strong>Short leg = - Cathode</strong>).</li>
                        <li>Connect one leg of the <strong>220Ω resistor</strong> to the same column as the LED's <strong>long leg (+)</strong>, and the other resistor leg into a separate empty column.</li>
                        <li>Use a jumper wire to connect that resistor column to <strong>Arduino Pin 13</strong>.</li>
                        <li>Use a black jumper wire to connect the LED's <strong>short leg (-)</strong> column to <strong>GND</strong> on the Arduino.</li>
                        <li>Plug in USB and upload the blink code below!</li>
                      </ol>
                    </div>

                    <div class="rounded-2xl bg-gold/15 border border-gold/40 p-4 space-y-2 text-xs sm:text-sm">
                      <p class="font-bold text-ink">No Physical Kit at Home Yet? Test It Virtually (2 mins)</p>
                      <p class="text-stone-700">Open <a href="https://wokwi.com/projects/new/arduino-uno" target="_blank" rel="noopener noreferrer" class="underline font-bold text-ink">Wokwi Arduino Simulator</a> or <a href="https://www.tinkercad.com/circuits" target="_blank" rel="noopener noreferrer" class="underline font-bold text-ink">Tinkercad Circuits</a>, add an Arduino Uno + LED + 220Ω resistor using the exact same steps above, paste the code below, and click <strong>Start Simulation</strong>.</p>
                    </div>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2.5 text-xs">
                      <p class="font-bold text-ink text-sm">Physical Starter Kit Inventory Checklist (For Org Meetups)</p>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Microcontroller (Arduino Uno/Nano, micro:bit, or SPIKE Hub)</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Data-capable USB cable (tested &amp; recognized by laptop)</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> Breadboard + M-M &amp; M-F Jumper Wires</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> LEDs + 220Ω Resistors</label>
                      <label class="flex items-center gap-2 text-stone-700"><input type="checkbox" class="rounded accent-amber-500"> At least 1 Sensor (HC-SR04 Ultrasonic, IR, or Color Sensor)</label>
                    </div>
                  </div>
                `,
            codeSnippet: `// Blink External LED on Pin 13
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH); // Turn LED ON
  delay(500);             // Wait 0.5 seconds
  digitalWrite(13, LOW);  // Turn LED OFF
  delay(500);             // Wait 0.5 seconds
}`
          },
          {
            id: "gs-3-3",
            code: "4.3",
            title: "Further Readings & References",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Want to dive deeper into any topic from <strong>Get Started</strong>? Explore the official reference articles used to build this course:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <a href="https://science.howstuffworks.com/robot.htm" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">HowStuffWorks: How Robots Work ↗</p>
                        <p class="text-xs text-stone-600">Deep dive into actuators, sensors, power sources, and end effectors.</p>
                      </a>
                      <a href="https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardware-and-software/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">GeeksforGeeks: Hardware vs. Software ↗</p>
                        <p class="text-xs text-stone-600">Full comparison of physical hardware and intangible software systems.</p>
                      </a>
                      <a href="https://www.origin-ic.com/blog/electronics-safety-for-beginners/47596#heading-6" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Origin-IC: Electronics Safety Guide ↗</p>
                        <p class="text-xs text-stone-600">Essential lab safety habits for beginners working with circuits.</p>
                      </a>
                      <a href="https://www.seeedstudio.com/blog/2020/01/06/how-to-use-a-breadboard-wiring-circuit-and-arduino-interfacing/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Seeed Studio: Breadboard &amp; Arduino Guide ↗</p>
                        <p class="text-xs text-stone-600">Visual walkthrough of breadboard buses, strips, and prototyping.</p>
                      </a>
                    </div>
                  </div>
                `
          }
        ]
      }
    ]
  }
);
