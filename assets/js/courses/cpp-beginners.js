window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "cpp-beginners",
    title: "C++ for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "C++",
    description: "Complete beginner C++ & Arduino course: syntax, debugging, variables, operators, if/else, loops, arrays, functions, and hardware I/O.",
    resources: [
      {"label":"Cisco NetAcad: C++ Essentials 1","type":"Course","url":"https://www.netacad.com/launch?id=6259a36a-b5e4-4d8f-81b0-a1d1ed4ee8c7&tab=curriculum&view=52d33cbe-33d7-5b45-af0c-a00f5500cf03"},
      {"label":"CodeBeauty: C++ for Beginners (YouTube Playlist)","type":"Video","url":"https://www.youtube.com/playlist?list=PL43pGnjiVwgQHLPnuH9ch-LhZdwckM8Tq"},
      {"label":"LearnCpp.com: Free Modern C++ Tutorials","type":"Guide","url":"https://www.learncpp.com/"},
      {"label":"Arduino Language Reference","type":"Docs","url":"https://docs.arduino.cc/language-reference/"},
      {"label":"Wokwi Arduino Simulator (Test Code Online)","type":"Web Tool","url":"https://wokwi.com/projects/new/arduino-uno"}
    ],
    modules: [
      {
        id: "cpp-m1",
        title: "Module 1: C++ Basics, Syntax & Debugging",
        lessons: [
          {
            id: "cpp-1-0",
            code: "1.0",
            title: "Course Overview & Why C++ for Robotics",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Welcome to <strong>C++ for Beginners</strong>! If you have never written a single line of code before, you are in the right place. This course is built to teach you C++ from the ground up—not just memorizing syntax, but understanding <em>why</em> every symbol exists and how it controls real motors and sensors.</p>
                    <p>Why do robotics teams like MRSP-UCC use <strong>C++</strong>? Microcontrollers such as Arduino, ESP32, and VEX V5 have limited memory and need fast, split-second timing to react to obstacles or follow a line. C++ gives you direct hardware speed while staying structured and reusable.</p>
                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2 text-sm">
                      <h4 class="font-extrabold text-ink">What You Will Master in 4 Modules</h4>
                      <ul class="list-disc pl-5 space-y-1 text-stone-700">
                        <li><strong>Module 1:</strong> Compilation, C++ syntax rules (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">;</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">{}</code>, comments), and debugging with the Serial Monitor.</li>
                        <li><strong>Module 2:</strong> Variables, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">const</code>, math &amp; logical operators (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">&amp;&amp;</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">||</code>), <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">if/else</code>, and <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">switch</code>.</li>
                        <li><strong>Module 3:</strong> Loops (<code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">for</code>, <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">while</code>), Arrays (for multi-sensor bots), and Functions with return values.</li>
                        <li><strong>Module 4:</strong> Digital/Analog I/O, buttons with <code class="px-1 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono">INPUT_PULLUP</code>, HC-SR04 + I2C LCD wiring, and the <strong>Smart Proximity Alert</strong> challenge.</li>
                      </ul>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-1-1",
            code: "1.1",
            title: "Natural Language, Machine Language & Compilation",
            visualHtml: `
                  <div class="space-y-5 text-stone-700 leading-relaxed">
                    <p>Humans communicate using <strong>natural languages</strong> like English or Filipino—full of context and flexible grammar. Computers, however, only understand <strong>machine language</strong>: pure binary (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">0</code>s and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">1</code>s) representing electrical ON and OFF pulses inside a chip.</p>
                    <p>To bridge that gap, we write instructions in a <strong>high-level programming language</strong> like C++. You write human-readable source code (such as <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">robot.ino</code>), and a translator program called a <strong>compiler</strong> checks your code for grammar mistakes and converts it into machine code your Arduino can execute.</p>

                    <div class="rounded-2xl bg-cream border border-stone-200 p-4 sm:p-5">
                      <p class="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">How Compilation Works</p>
                      <svg viewBox="0 0 640 120" class="w-full h-auto" role="img" aria-label="C++ compilation flow diagram">
                        <rect x="10" y="20" width="165" height="78" rx="14" fill="#FFFFFF" stroke="#D6D3D1" stroke-width="2"/>
                        <text x="92" y="50" text-anchor="middle" fill="#141619" font-size="14" font-weight="800">Source Code</text>
                        <text x="92" y="70" text-anchor="middle" fill="#57534E" font-size="11">robot.cpp / .ino</text>

                        <path d="M181 59 L221 59" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="221,53 233,59 221,65" fill="#141619"/>

                        <rect x="235" y="20" width="170" height="78" rx="14" fill="#F4C424"/>
                        <text x="320" y="50" text-anchor="middle" fill="#141619" font-size="14" font-weight="800">Compiler</text>
                        <text x="320" y="70" text-anchor="middle" fill="#44403C" font-size="11">Checks syntax &amp; translates</text>

                        <path d="M411 59 L451 59" stroke="#141619" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="451,53 463,59 451,65" fill="#141619"/>

                        <rect x="465" y="20" width="165" height="78" rx="14" fill="#141619"/>
                        <text x="547" y="50" text-anchor="middle" fill="#F4C424" font-size="14" font-weight="800">Machine Code</text>
                        <text x="547" y="70" text-anchor="middle" fill="#E7E5E4" font-size="11">10110010... (Runs!)</text>
                      </svg>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-1-2",
            code: "1.2",
            title: "C++ Grammar: Semicolons, Braces & Comments",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Every language has punctuation rules, and C++ is strict about four symbols. Almost 90% of beginner compiler errors happen because one of these was missed:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">1. Semicolon (<code class="font-mono">;</code>)</h4>
                        <p class="text-stone-600">Acts like a period at the end of a sentence. Every instruction line must end with <code class="font-mono">;</code>.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">2. Curly Braces (<code class="font-mono">{ }</code>)</h4>
                        <p class="text-stone-600">Group lines of code together into blocks (like inside <code class="font-mono">setup()</code>, <code class="font-mono">loop()</code>, or an <code class="font-mono">if</code> block).</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">3. Comments (<code class="font-mono">//</code> and <code class="font-mono">/* */</code>)</h4>
                        <p class="text-stone-600">Notes for humans that the compiler completely ignores. Use <code class="font-mono">//</code> for one line or <code class="font-mono">/* ... */</code> for multiple lines.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">4. Case Sensitivity</h4>
                        <p class="text-stone-600"><code class="font-mono">ledPin</code> and <code class="font-mono">ledpin</code> are two completely different names in C++. Capitalization matters!</p>
                      </div>
                    </div>
                  </div>
                `,
            codeSnippet: `/*
  Multi-line comment:
  First Arduino C++ sketch
*/
void setup() {            // Opening brace starts the block
  pinMode(13, OUTPUT);    // Ends with a semicolon ;
}                         // Closing brace ends the block

void loop() {
  digitalWrite(13, HIGH);
}`
          },
          {
            id: "cpp-1-3",
            code: "1.3",
            title: "Standard C++ vs. Arduino & Serial Debugging",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>When you watch standard C++ tutorials (like CodeBeauty's playlist), programs start in <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int main()</code> and print text with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">std::cout</code>. On an Arduino, the exact same C++ rules apply—except Arduino gives you <strong><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">setup()</code></strong> (runs once) and <strong><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">loop()</code></strong> (repeats forever).</p>
                    <p>How do you see what your robot is "thinking" if it has no monitor? Use the <strong>Serial Monitor</strong>! By calling <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Serial.begin(9600);</code> in <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">setup()</code>, your Arduino sends live text and sensor numbers over the USB cable right to your laptop screen.</p>
                  </div>
                `,
            codeSnippet: `// --- STANDARD C++ (PC Console) ---
#include <iostream>
int main() {
  std::cout << "Hello MRSP-UCC!" << std::endl;
  return 0;
}

// --- ARDUINO C++ (Robot + Serial Monitor) ---
void setup() {
  Serial.begin(9600);              // Start USB text link at 9600 baud
  Serial.println("Robot booted!"); // Prints with a new line
}
void loop() {
  Serial.println("Scanning...");
  delay(1000);
}`
          }
        ]
      },
      {
        id: "cpp-m2",
        title: "Module 2: Variables, Operators & Decisions",
        lessons: [
          {
            id: "cpp-2-0",
            code: "2.0",
            title: "Variables, Data Types & Constants (const)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A <strong>variable</strong> is a labeled box in memory that stores data your robot uses—like motor speed or sensor distance. Because C++ is a <em>statically typed</em> language, you must tell the compiler what kind of data the box holds when you create it.</p>
                    <p>If a number should <strong>never change</strong> while the robot runs (like which pin your LED is plugged into), add the keyword <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">const</code> in front of it so you can't accidentally overwrite it later.</p>

                    <div class="overflow-x-auto rounded-2xl border border-stone-200">
                      <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-ink text-gold">
                          <tr>
                            <th class="px-4 py-2.5 font-bold">Type</th>
                            <th class="px-4 py-2.5 font-bold">What It Stores</th>
                            <th class="px-4 py-2.5 font-bold">Robotics Example</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-stone-200 bg-white">
                          <tr><td class="px-4 py-2.5 font-mono font-bold">int</td><td class="px-4 py-2.5">Whole numbers (no decimals)</td><td class="px-4 py-2.5 font-mono text-xs">int motorSpeed = 180;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">float</td><td class="px-4 py-2.5">Decimal numbers</td><td class="px-4 py-2.5 font-mono text-xs">float batteryVolts = 7.42;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">bool</td><td class="px-4 py-2.5">true or false (1 or 0)</td><td class="px-4 py-2.5 font-mono text-xs">bool lineDetected = true;</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">char</td><td class="px-4 py-2.5">Single letter/symbol</td><td class="px-4 py-2.5 font-mono text-xs">char dir = 'F';</td></tr>
                          <tr><td class="px-4 py-2.5 font-mono font-bold">const int</td><td class="px-4 py-2.5">Read-only pin number</td><td class="px-4 py-2.5 font-mono text-xs">const int ledPin = 13;</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-2-1",
            code: "2.1",
            title: "Math, Comparison & Logical Operators (&&, ||, !)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Robots constantly do math and compare numbers. Basic math uses <code class="font-mono">+</code>, <code class="font-mono">-</code>, <code class="font-mono">*</code> (multiply), <code class="font-mono">/</code> (divide), and <code class="font-mono">%</code> (remainder). Watch out for <strong>integer division</strong>: in C++, <code class="font-mono">5 / 2</code> equals <code class="font-mono">2</code> (not <code class="font-mono">2.5</code>) unless you use a decimal like <code class="font-mono">5.0 / 2.0</code>!</p>
                    <p>When combining two sensor conditions, use <strong>Logical Operators</strong>:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">&amp;&amp;</code> (AND):</strong> True only if <em>both</em> sides are true (e.g., <code class="font-mono">leftBlack &amp;&amp; rightBlack</code> -> intersection!).</li>
                      <li><strong><code class="font-mono">||</code> (OR):</strong> True if <em>either</em> side is true (e.g., <code class="font-mono">frontDist &lt; 15 || bumperHit</code> -> stop!).</li>
                      <li><strong><code class="font-mono">!</code> (NOT):</strong> Flips true to false, or false to true (e.g., <code class="font-mono">!isPressed</code>).</li>
                    </ul>
                  </div>
                `,
            codeSnippet: `int leftSensor = 1;   // 1 = black line
int rightSensor = 0;  // 0 = white floor
int distCm = 20;

if (leftSensor == 1 && rightSensor == 0) {
  Serial.println("Turn Left!");
}
if (distCm < 10 || distCm > 200) {
  Serial.println("Out of safe range!");
}`
          },
          {
            id: "cpp-2-2",
            code: "2.2",
            title: "Conditionals: if, else if, else & switch",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Use <strong><code class="font-mono">if / else if / else</code></strong> when your robot has more than two choices—for example, deciding between <em>Stop</em>, <em>Slow Down</em>, or <em>Full Speed</em> based on obstacle distance. C++ checks conditions from top to bottom and runs only the <strong>first</strong> branch that matches.</p>
                    <p>When checking one exact variable against fixed options (like Bluetooth remote commands <code class="font-mono">'F'</code>, <code class="font-mono">'B'</code>, <code class="font-mono">'L'</code>, <code class="font-mono">'R'</code>), a <strong><code class="font-mono">switch</code></strong> statement is cleaner than chaining five <code class="font-mono">else if</code> blocks. Don't forget <code class="font-mono">break;</code> at the end of each <code class="font-mono">case</code>!</p>
                  </div>
                `,
            codeSnippet: `int dist = 25;
if (dist < 10) {
  Serial.println("STOP!");
} else if (dist < 30) {
  Serial.println("Slow down");
} else {
  Serial.println("Full speed ahead");
}

char cmd = 'F';
switch (cmd) {
  case 'F': Serial.println("Forward"); break;
  case 'B': Serial.println("Backward"); break;
  default:  Serial.println("Stop"); break;
}`
          },
          {
            id: "cpp-2-3",
            code: "2.3",
            title: "Quick Check: Variables & Logic Mini-Quiz",
            summary: "Test your Module 2 skills before moving on to loops, arrays, and functions:",
            quiz: [
              {
                "q": "1. In C++, what is the result of int x = 5 / 2; ?",
                "options": [
                  "2.5",
                  "2",
                  "3"
                ],
                "answerIndex": 1,
                "feedback": "Correct! Dividing two integers drops the decimal remainder, giving 2. Use float with 5.0 / 2.0 for 2.5."
              },
              {
                "q": "2. Which operator means \"BOTH condition A AND condition B must be true\"?",
                "options": [
                  "||",
                  "&&",
                  "=="
                ],
                "answerIndex": 1,
                "feedback": "Correct! && is logical AND; || is logical OR."
              },
              {
                "q": "3. Why do we write const int ledPin = 13; instead of just int ledPin = 13;?",
                "options": [
                  "It makes the LED twice as bright",
                  "It prevents your code from accidentally changing the pin number",
                  "It is required for loops"
                ],
                "answerIndex": 1,
                "feedback": "Correct! const locks the value as read-only so it cannot be overwritten by mistake."
              }
            ]
          }
        ]
      },
      {
        id: "cpp-m3",
        title: "Module 3: Loops, Arrays & Functions",
        lessons: [
          {
            id: "cpp-3-0",
            code: "3.0",
            title: "Loops: for, while & How Iteration Works",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Instead of copying and pasting the same 4 lines ten times, programmers use <strong>loops</strong> to repeat actions automatically.</p>
                    <p>A <strong><code class="font-mono">for</code> loop</strong> is used when you know <em>how many times</em> to repeat (for example, blinking an LED 5 times or reading 5 IR sensors). It has three parts inside parentheses: <code class="font-mono">for (start; condition; step)</code>:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">int i = 0;</code></strong> — Start counting at 0.</li>
                      <li><strong><code class="font-mono">i &lt; 5;</code></strong> — Keep looping as long as <code class="font-mono">i</code> is less than 5 (runs for 0, 1, 2, 3, 4).</li>
                      <li><strong><code class="font-mono">i++</code></strong> — Add 1 to <code class="font-mono">i</code> after each round.</li>
                    </ul>
                    <p>A <strong><code class="font-mono">while</code> loop</strong> repeats as long as a condition stays true—ideal for waiting until a start button is pressed (<code class="font-mono">while (digitalRead(btnPin) == HIGH) { }</code>).</p>
                  </div>
                `,
            codeSnippet: `// Blink 5 times using a for loop
for (int i = 0; i < 5; i++) {
  digitalWrite(13, HIGH);
  delay(200);
  digitalWrite(13, LOW);
  delay(200);
}

// Wait until a button (connected to GND) is pressed
while (digitalRead(2) == HIGH) {
  // Do nothing, just wait...
}`
          },
          {
            id: "cpp-3-1",
            code: "3.1",
            title: "Arrays: Managing Multiple Sensors & LEDs",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Imagine building a Line Follower with 5 IR sensors. Creating <code class="font-mono">sensor1</code>, <code class="font-mono">sensor2</code>, <code class="font-mono">sensor3</code>, <code class="font-mono">sensor4</code>, <code class="font-mono">sensor5</code> gets messy fast. An <strong>array</strong> stores a whole list of values under one name, indexed starting at <strong>0</strong>!</p>
                    <p>Pairing an <strong>array</strong> with a <strong><code class="font-mono">for</code> loop</strong> lets you set up or read all 5 sensors in just 3 lines of code.</p>
                  </div>
                `,
            codeSnippet: `// 5 IR sensor pins stored in one array (indexes 0 to 4)
int sensorPins[5] = {A0, A1, A2, A3, A4};

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 5; i++) {
    pinMode(sensorPins[i], INPUT);
  }
}

void loop() {
  // Print all 5 sensor readings
  for (int i = 0; i < 5; i++) {
    Serial.print(analogRead(sensorPins[i]));
    Serial.print(" ");
  }
  Serial.println();
}`
          },
          {
            id: "cpp-3-2",
            code: "3.2",
            title: "Functions: Parameters & Return Values",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>A <strong>function</strong> packages a reusable task under a clear name so your <code class="font-mono">loop()</code> reads like plain English. Functions come in two flavors:</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm text-stone-700">
                      <li><strong><code class="font-mono">void</code> functions:</strong> Perform an action (like <code class="font-mono">driveForward(int speed)</code>) and return nothing.</li>
                      <li><strong>Value-returning functions:</strong> Calculate a result and send it back using <code class="font-mono">return</code> (like <code class="font-mono">int readDistanceCm()</code>).</li>
                    </ul>
                  </div>
                `,
            codeSnippet: `// Function that RETURNS an integer distance
int readDistanceCm(int trig, int echo) {
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long duration = pulseIn(echo, HIGH);
  return duration * 0.034 / 2;
}

void loop() {
  int dist = readDistanceCm(9, 10); // Clean 1-line call!
  Serial.println(dist);
  delay(200);
}`
          }
        ]
      },
      {
        id: "cpp-m4",
        title: "Module 4: Hardware I/O & Prototype Challenge",
        lessons: [
          {
            id: "cpp-4-0",
            code: "4.0",
            title: "Digital, Analog & Pushbutton Input (INPUT_PULLUP)",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Arduino pins communicate in three primary ways:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Digital Output</h4>
                        <p class="text-stone-600"><code class="font-mono">digitalWrite(13, HIGH/LOW)</code> sends full 5V (ON) or 0V (OFF) to LEDs and buzzers.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">PWM Output (~)</h4>
                        <p class="text-stone-600"><code class="font-mono">analogWrite(pin, 0..255)</code> varies motor speed or LED brightness on <code class="font-mono">~</code> pins.</p>
                      </div>
                      <div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1">
                        <h4 class="font-extrabold text-ink">Button Input</h4>
                        <p class="text-stone-600"><code class="font-mono">pinMode(2, INPUT_PULLUP)</code> uses Arduino's built-in resistor! Button reads <code class="font-mono">LOW</code> when pressed.</p>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-4-1",
            code: "4.1",
            title: "Wiring HC-SR04 Ultrasonic & 16x2 I2C LCD",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Let's wire two essential robotics parts to your Arduino Uno: the <strong>HC-SR04 Ultrasonic Sensor</strong> (measures distance using sound waves; <code class="font-mono">0.034 / 2</code> converts microseconds of travel time into one-way centimeters) and a <strong>16x2 I2C LCD</strong> (displays live text using only 4 wires).</p>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div class="overflow-x-auto rounded-2xl border border-stone-200">
                        <table class="w-full text-left text-xs">
                          <thead class="bg-ink text-gold">
                            <tr><th class="px-3 py-2">HC-SR04 Pin</th><th class="px-3 py-2">Arduino Uno</th></tr>
                          </thead>
                          <tbody class="divide-y divide-stone-200 bg-white">
                            <tr><td class="px-3 py-2 font-bold">VCC</td><td class="px-3 py-2 font-mono">5V</td></tr>
                            <tr><td class="px-3 py-2 font-bold">TRIG</td><td class="px-3 py-2 font-mono">Pin 9</td></tr>
                            <tr><td class="px-3 py-2 font-bold">ECHO</td><td class="px-3 py-2 font-mono">Pin 10</td></tr>
                            <tr><td class="px-3 py-2 font-bold">GND</td><td class="px-3 py-2 font-mono">GND</td></tr>
                          </tbody>
                        </table>
                      </div>

                      <div class="overflow-x-auto rounded-2xl border border-stone-200">
                        <table class="w-full text-left text-xs">
                          <thead class="bg-gold text-ink">
                            <tr><th class="px-3 py-2">I2C LCD Pin</th><th class="px-3 py-2">Arduino Uno</th></tr>
                          </thead>
                          <tbody class="divide-y divide-stone-200 bg-white">
                            <tr><td class="px-3 py-2 font-bold">GND</td><td class="px-3 py-2 font-mono">GND</td></tr>
                            <tr><td class="px-3 py-2 font-bold">VCC</td><td class="px-3 py-2 font-mono">5V</td></tr>
                            <tr><td class="px-3 py-2 font-bold">SDA</td><td class="px-3 py-2 font-mono">A4</td></tr>
                            <tr><td class="px-3 py-2 font-bold">SCL</td><td class="px-3 py-2 font-mono">A5</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                `
          },
          {
            id: "cpp-4-2",
            type: "activity",
            code: "4.2",
            title: "Activity: Smart Proximity Alert Prototype",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Put everything from Modules 1–4 together! Using your Arduino kit (or <a href="https://wokwi.com/projects/new/arduino-uno" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-ink">Wokwi Simulator</a>), build a <strong>Smart Proximity Alert</strong>:</p>
                    <ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700">
                      <li>Wire the HC-SR04 sensor, I2C LCD, and an LED (+ 220Ω resistor on Pin 13).</li>
                      <li>Create a reusable function <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int readDistanceCm()</code> that triggers the sensor and returns the distance in cm.</li>
                      <li>Print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Dist: XX cm</code> on row 1 of the LCD.</li>
                      <li>If distance is less than <strong>15 cm</strong>, turn the LED <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">HIGH</code> and print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">ALERT!</code> on row 2; otherwise keep the LED <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">LOW</code> and print <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Clear</code>.</li>
                    </ol>

                    <details class="rounded-2xl bg-cream border border-stone-200 p-4">
                      <summary class="cursor-pointer font-bold text-xs sm:text-sm text-ink">Stuck? Click here to reveal a Reference Solution</summary>
                      <div class="mt-3 rounded-xl bg-ink text-stone-100 p-4 overflow-x-auto text-xs font-mono leading-relaxed">
<pre><code>#include &lt;Wire.h&gt;
#include &lt;LiquidCrystal_I2C.h&gt;

LiquidCrystal_I2C lcd(0x27, 16, 2);
const int trigPin = 9;
const int echoPin = 10;
const int ledPin = 13;

int readDistanceCm() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return duration * 0.034 / 2;
}

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledPin, OUTPUT);
  lcd.init();
  lcd.backlight();
}

void loop() {
  int distance = readDistanceCm();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Dist: "); lcd.print(distance); lcd.print(" cm");

  if (distance &gt; 0 &amp;&amp; distance &lt; 15) {
    digitalWrite(ledPin, HIGH);
    lcd.setCursor(0, 1); lcd.print("ALERT: Too Close!");
  } else {
    digitalWrite(ledPin, LOW);
    lcd.setCursor(0, 1); lcd.print("Status: Clear");
  }
  delay(250);
}</code></pre>
                      </div>
                    </details>
                  </div>
                `
          },
          {
            id: "cpp-4-3",
            code: "4.3",
            title: "Further Readings & Video Tutorials",
            visualHtml: `
                  <div class="space-y-4 text-stone-700 leading-relaxed">
                    <p>Keep leveling up your C++ skills with these curated courses, video playlists, and official references:</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <a href="https://www.netacad.com/launch?id=6259a36a-b5e4-4d8f-81b0-a1d1ed4ee8c7&tab=curriculum&view=52d33cbe-33d7-5b45-af0c-a00f5500cf03" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Cisco NetAcad: C++ Essentials 1 ↗</p>
                        <p class="text-xs text-stone-600">Structured C++ fundamentals and certification prep.</p>
                      </a>
                      <a href="https://www.youtube.com/playlist?list=PL43pGnjiVwgQHLPnuH9ch-LhZdwckM8Tq" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">CodeBeauty: C++ for Beginners Playlist ↗</p>
                        <p class="text-xs text-stone-600">Beginner-friendly video walkthroughs on variables, loops, and functions.</p>
                      </a>
                      <a href="https://www.learncpp.com/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">LearnCpp.com ↗</p>
                        <p class="text-xs text-stone-600">Step-by-step written guide for modern C++ concepts.</p>
                      </a>
                      <a href="https://docs.arduino.cc/language-reference/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1">
                        <p class="font-bold text-ink">Arduino Language Reference ↗</p>
                        <p class="text-xs text-stone-600">Official lookup for pinMode, digitalWrite, analogWrite, and pulseIn.</p>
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
