window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "python-beginners",
    title: "Python for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "Py",
    description: "Complete beginner Python course: setup, variables, operators, if/elif/else, loops, lists, dictionaries, functions, files, and serial links to Arduino.",
    resources: [
      {"label":"Python 3 Downloads","type":"Software","url":"https://www.python.org/downloads/"},
      {"label":"Visual Studio Code","type":"Software","url":"https://code.visualstudio.com/"},
      {"label":"Official Python Tutorial","type":"Docs","url":"https://docs.python.org/3/tutorial/"},
      {"label":"freeCodeCamp: Scientific Computing with Python","type":"Course","url":"https://www.freecodecamp.org/learn/scientific-computing-with-python/"},
      {"label":"pyserial Documentation","type":"Docs","url":"https://pyserial.readthedocs.io/en/latest/shortintro.html"}
    ],
    modules: [
      {
        id: "py-m1",
        title: "Module 1: Python Basics, Setup & Variables",
        lessons: [
          {
            id: "py-1-0",
            code: "1.0",
            title: "Course Overview & Why Python for Robotics",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Welcome to <strong>Python for Beginners</strong>! No prior coding experience is needed. Python reads almost like English, which makes it the fastest way to go from zero to a working script.</p><p>Where does MRSP-UCC use Python? On <strong>Raspberry Pi</strong> and laptops for camera vision (OpenCV), sensor logging, serial links to Arduino, ROS nodes, and VEX V5 / SPIKE Prime programs. Arduino code is usually C++, while Python is the "brain" that sits on a bigger computer and talks to it.</p><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-2 text-sm"><h4 class="font-extrabold text-ink">What You Will Master in 4 Modules</h4><ul class="list-disc pl-5 space-y-1 text-stone-700"><li><strong>Module 1:</strong> Installing Python and VS Code, indentation, comments, variables, data types, f-strings, and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">input()</code>.</li><li><strong>Module 2:</strong> Math, comparison, and logical operators, then decisions with if / elif / else.</li><li><strong>Module 3:</strong> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">for</code> and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">while</code> loops, lists, dictionaries, and functions with return values.</li><li><strong>Module 4:</strong> Errors and debugging, files and CSV logging, talking to an Arduino with pyserial, and the <strong>Robot Decision Simulator</strong> challenge.</li></ul></div></div>`
          },
          {
            id: "py-1-1",
            code: "1.1",
            title: "Installing Python 3 & Visual Studio Code",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>You need two tools: the <strong>Python interpreter</strong>, which runs your code line by line, and an <strong>editor</strong> such as Visual Studio Code. Install them in this order:</p><ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700"><li>Download Python 3 from python.org. On Windows, tick <strong>Add python.exe to PATH</strong> in the installer.</li><li>Install Visual Studio Code, then add the official <strong>Python</strong> extension from the Extensions tab.</li><li>Open a terminal and run <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">python --version</code> (or <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">python3 --version</code> on Linux/macOS/Raspberry Pi). You should see a version number.</li><li>Create a file named <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">hello.py</code>, paste the snippet below, and run it with the play button or <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">python hello.py</code>.</li></ol><p class="text-sm text-stone-600">No install yet? You can still follow along using any online Python runner, but install locally before Module 4 since serial and file access need it.</p></div>`,
            tip: "If 'python' is not recognized on Windows, the PATH box was not ticked. Re-run the installer, choose Modify, and enable it.",
            codeSnippet: `print("Hello MRSP-UCC!")`
          },
          {
            id: "py-1-2",
            code: "1.2",
            title: "Python Grammar: Indentation, Comments & print()",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Python has far less punctuation than C++, but it is strict about one thing: <strong>indentation</strong>. The spaces at the start of a line decide which block the line belongs to.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">1. Indentation</h4><p class="text-stone-600">Use 4 spaces to start a block (after <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">:</code>). Mixing tabs and spaces causes an <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">IndentationError</code>.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">2. Colon (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">:</code>)</h4><p class="text-stone-600">Lines that open a block (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">if</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">for</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">def</code>) must end with a colon.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">3. Comments (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">#</code>)</h4><p class="text-stone-600">Everything after # on a line is ignored by Python. Use it to explain why, not what.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">4. Case Sensitivity</h4><p class="text-stone-600"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">speed</code> and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Speed</code> are different names. Also <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">True</code> and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">False</code> must be capitalized.</p></div></div><p><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">print()</code> shows text on screen. It is your main debugging tool, the same way <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Serial.println()</code> is on Arduino.</p></div>`,
            tip: "Configure VS Code to insert 4 spaces when you press Tab. It is the default for Python files.",
            codeSnippet: `# This is a comment
print("Robot booting...")
print("Speed:", 65, "%")

if 65 > 50:
    print("Fast mode")   # indented = inside the if block
print("Done")              # not indented = outside the block`
          },
          {
            id: "py-1-3",
            code: "1.3",
            title: "Variables, Data Types & f-Strings",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>A <strong>variable</strong> is a labeled box that stores a value. Unlike C++, you do not declare a type. Python figures it out from the value. The four types you will use constantly:</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int</code></h4><p class="text-stone-600">Whole numbers: motor speed 65, encoder ticks 1200.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">float</code></h4><p class="text-stone-600">Decimals: distance 12.7 cm, battery 7.4 V.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">str</code></h4><p class="text-stone-600">Text in quotes: "MRSP-Bot", "STOP".</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">bool</code></h4><p class="text-stone-600">True or False: is_running, obstacle_detected.</p></div></div><p>Use <strong>f-strings</strong> to put variables inside text: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">f"Speed: {speed}%"</code>. Check any value's type with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">type(x)</code>. Names should be lowercase with underscores (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">left_sensor</code>), a style called snake_case.</p></div>`,
            tip: "Use descriptive names like left_sensor instead of x. Future you will thank present you.",
            codeSnippet: `robot_name = "MRSP-Bot"
speed = 65
voltage = 7.4
is_running = True

print(f"{robot_name} speed: {speed}%")
print(f"Battery: {voltage:.1f} V")   # .1f = 1 decimal place
print(type(speed), type(voltage))`
          },
          {
            id: "py-1-4",
            code: "1.4",
            title: "User Input & Type Conversion",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">input()</code> pauses the program and waits for the user to type something. It <strong>always returns a string</strong>, even if the user types digits, so you must convert it before doing math.</p><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int()</code> for whole numbers, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">float()</code> for decimals, and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">str()</code> to turn a number back into text. Converting text that is not a number (like "abc") raises a <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">ValueError</code>, which we handle properly in Module 4.</p></div>`,
            tip: "If you see 'can only concatenate str', you forgot to convert the input() result.",
            codeSnippet: `name = input("Robot name: ")
cm = float(input("Distance in cm: "))   # convert str -> float

meters = cm / 100
print(f"{name} sees an object {meters} m away")

print("5" + "5")        # 55  (text joined)
print(int("5") + 5)      # 10  (math)`
          },
          {
            id: "py-1-5",
            code: "1.5",
            title: "Quick Check: Basics Mini-Quiz",
            summary: "Test your Module 1 skills before moving on to operators and decisions:",
            quiz: [
              {
                "q": "1. What type does input() always return?",
                "options": ["int","str","float"],
                "answerIndex": 1,
                "feedback": "Correct! input() returns a string. Convert it with int() or float() before doing math."
              },
              {
                "q": "2. What is the output of print(type(7.0))?",
                "options": ["<class 'int'>","<class 'float'>","<class 'str'>"],
                "answerIndex": 1,
                "feedback": "Correct! Any number with a decimal point is a float, even 7.0."
              },
              {
                "q": "3. Which line causes a NameError?",
                "options": ["speed = 65","print(speed) before speed was ever assigned","print(f\"Speed: {speed}\") after speed = 65"],
                "answerIndex": 1,
                "feedback": "Correct! Using a name that was never assigned raises a NameError. Also remember that speed and Speed are different names."
              }
            ]
          }
        ]
      },
      {
        id: "py-m2",
        title: "Module 2: Operators & Decisions",
        lessons: [
          {
            id: "py-2-0",
            code: "2.0",
            title: "Math, Comparison & Logical Operators",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Python has the usual math operators plus a few handy extras. Comparisons produce a <strong>bool</strong> (True or False) that drives every decision your robot makes.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Math</h4><p class="text-stone-600"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">+</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">-</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">*</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">/</code> (always float) <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">//</code> (whole-number divide) <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">%</code> (remainder) <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">**</code> (power).</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Comparison</h4><p class="text-stone-600"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">==</code> equal, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">!=</code> not equal, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">&gt;</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">&lt;</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">&gt;=</code> <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">&lt;=</code>. Do not confuse <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">==</code> (compare) with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">=</code> (assign).</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Logical</h4><p class="text-stone-600">Python uses words: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">and</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">or</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">not</code> instead of &&, ||, !.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Shortcuts</h4><p class="text-stone-600"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">x += 5</code> means <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">x = x + 5</code>. Same idea for -=, *=, /=.</p></div></div><p>Careful: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">5 / 2</code> gives <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">2.5</code> in Python (unlike C++ integers). Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">5 // 2</code> to get <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">2</code>.</p></div>`,
            codeSnippet: `print(5 / 2)    # 2.5
print(5 // 2)   # 2
print(17 % 5)   # 2  (remainder)
print(2 ** 3)   # 8

left, right = 12, 40
print(left < 15 and right > 30)   # True
print(not (left == right))        # True

speed = 50
speed += 10
print(speed)                      # 60`
          },
          {
            id: "py-2-1",
            code: "2.1",
            title: "Decisions: if, elif & else",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">if / elif / else</code> when your robot has more than two choices. Python checks conditions from top to bottom and runs only the <strong>first</strong> branch that is True. Remember the colon and the indentation.</p><p>Python 3.10+ also has <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">match / case</code> for one variable against fixed options (like Bluetooth commands "F", "B", "L", "R"). An <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">if / elif</code> chain works on every version and is fine for beginners.</p></div>`,
            tip: "Order your elif branches from most specific to least specific. A broad condition placed first would hide the narrower ones below it.",
            codeSnippet: `dist = 25
if dist < 10:
    print("STOP!")
elif dist < 30:
    print("Slow down")
else:
    print("Full speed ahead")

cmd = "F"
if cmd == "F":
    print("Forward")
elif cmd == "B":
    print("Backward")
else:
    print("Stop")`
          },
          {
            id: "py-2-2",
            code: "2.2",
            title: "Truthiness, Ranges & Chained Comparisons",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Python lets you chain comparisons exactly like math: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">10 &lt;= dist &lt; 30</code>. It also treats some values as <strong>false</strong> automatically: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">0</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">0.0</code>, empty text <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">""</code>, and empty lists. Everything else counts as true.</p><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">in</code> to test membership: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">cmd in ("F", "B")</code> replaces long <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">or</code> chains.</p></div>`,
            codeSnippet: `dist = 18
if 10 <= dist < 30:
    print("Caution zone")

cmd = "L"
if cmd in ("L", "R"):
    print("Turning")

name = ""
if not name:
    print("Name is empty")`
          },
          {
            id: "py-2-3",
            code: "2.3",
            title: "Quick Check: Operators & Decisions Mini-Quiz",
            summary: "Test your Module 2 skills before moving on to loops, lists, and functions:",
            quiz: [
              {
                "q": "1. What does print(7 // 2) display?",
                "options": ["3.5","3","4"],
                "answerIndex": 1,
                "feedback": "Correct! // is floor division and keeps only the whole part. 7 / 2 would give 3.5."
              },
              {
                "q": "2. Which keyword means BOTH conditions must be true?",
                "options": ["or","and","not"],
                "answerIndex": 1,
                "feedback": "Correct! and requires both sides to be True. or needs at least one."
              },
              {
                "q": "3. What is wrong with: if speed = 50:",
                "options": ["Nothing, it works","= assigns; use == to compare","It needs curly braces"],
                "answerIndex": 1,
                "feedback": "Correct! A single = assigns a value. Comparison needs ==, and the line must end with a colon."
              }
            ]
          }
        ]
      },
      {
        id: "py-m3",
        title: "Module 3: Loops, Lists, Dictionaries & Functions",
        lessons: [
          {
            id: "py-3-0",
            code: "3.0",
            title: "for Loops & range()",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>A <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">for</code> loop repeats a block a known number of times or once per item in a collection. <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">range(n)</code> produces 0 up to n-1, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">range(a, b)</code> starts at a, and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">range(a, b, step)</code> jumps by step.</p><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">break</code> to leave a loop early and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">continue</code> to skip to the next round.</p></div>`,
            codeSnippet: `for i in range(5):
    print("Scan", i)          # 0,1,2,3,4

for angle in range(0, 181, 45):
    print("Servo angle:", angle)   # 0,45,90,135,180

for reading in [30, 12, 20]:
    if reading < 15:
        print("Obstacle!")
        break`
          },
          {
            id: "py-3-1",
            code: "3.1",
            title: "while Loops & Timing",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>A <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">while</code> loop repeats as long as its condition stays True. Robots use it to keep checking sensors. If the condition never becomes False, you get an infinite loop, which is intentional on a robot (like Arduino's <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">loop()</code>) but a bug in a homework script.</p><p>Always add <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">time.sleep()</code> inside infinite loops so the CPU does not run at 100%. Press <strong>Ctrl+C</strong> to stop a running script.</p></div>`,
            tip: "Forgetting to update the variable that the while condition depends on (like count) is the classic cause of accidental infinite loops.",
            codeSnippet: `import time

count = 0
while count < 3:
    print("Tick", count)
    count += 1
    time.sleep(0.5)

# Robot-style forever loop
try:
    while True:
        print("Checking sensors...")
        time.sleep(1)
except KeyboardInterrupt:
    print("Stopped by user")`
          },
          {
            id: "py-3-2",
            code: "3.2",
            title: "Lists, Tuples & Dictionaries",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>One variable per sensor gets messy fast. Python collections store many values together:</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">List <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">[ ]</code></h4><p class="text-stone-600">Ordered and changeable. Perfect for a series of sensor readings. Index starts at 0.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Tuple <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">( )</code></h4><p class="text-stone-600">Ordered but fixed. Good for coordinates like (x, y) that should not change.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Dictionary <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">{ }</code></h4><p class="text-stone-600">Key-value pairs. Label data by name: {"left": 12, "right": 40}.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink">Useful tools</h4><p class="text-stone-600"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">len()</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">append()</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">min()</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">max()</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">sum()</code>, and slicing like <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">readings[-3:]</code> for the last three values.</p></div></div></div>`,
            codeSnippet: `readings = [30, 12, 20]
readings.append(45)
print(readings[0], readings[-1])   # 30 45
print(len(readings), max(readings), min(readings))
print("Average:", sum(readings) / len(readings))

sensors = {"left": 12, "right": 40, "front": 25}
sensors["front"] = 8
for name, value in sensors.items():
    print(f"{name}: {value} cm")

start = (0, 0)   # tuple: fixed position`
          },
          {
            id: "py-3-3",
            code: "3.3",
            title: "Functions with Parameters & return",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>A function is a reusable block of code. Define it with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">def</code>, give it <strong>parameters</strong> (inputs), and send a result back with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">return</code>. Write the logic once and call it as many times as you need.</p><p>Parameters can have <strong>default values</strong> (<code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">def forward(speed=50)</code>). Variables created inside a function exist only inside it, which is called <strong>local scope</strong>.</p></div>`,
            tip: "A function without return gives back None. If your result prints None, you probably forgot return.",
            codeSnippet: `def check_distance(cm, limit=15):
    if cm < limit:
        return "STOP"
    return "GO"

def average(values):
    return sum(values) / len(values)

for d in [30, 12, 20]:
    print(d, "cm ->", check_distance(d))

print(average([30, 12, 20]))
print(check_distance(25, limit=30))`
          },
          {
            id: "py-3-4",
            code: "3.4",
            title: "Quick Check: Loops, Lists & Functions Mini-Quiz",
            summary: "Test your Module 3 skills before moving on to robotics applications:",
            quiz: [
              {
                "q": "1. What does list(range(1, 6)) produce?",
                "options": ["[1, 2, 3, 4, 5]","[1, 2, 3, 4, 5, 6]","[0, 1, 2, 3, 4, 5]"],
                "answerIndex": 0,
                "feedback": "Correct! range stops one before the end value, so 1 through 5."
              },
              {
                "q": "2. Given d = {'left': 12}, how do you read the value 12?",
                "options": ["d(0)","d['left']","d.left"],
                "answerIndex": 1,
                "feedback": "Correct! Dictionaries are indexed by key: d['left']."
              },
              {
                "q": "3. What does a function return if it has no return statement?",
                "options": ["0","An empty string","None"],
                "answerIndex": 2,
                "feedback": "Correct! Python functions return None by default."
              }
            ]
          }
        ]
      },
      {
        id: "py-m4",
        title: "Module 4: Errors, Files, Serial & the Final Challenge",
        lessons: [
          {
            id: "py-4-0",
            code: "4.0",
            title: "Reading Errors & try / except",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Every programmer sees errors daily. Python prints a <strong>traceback</strong>. Read it from the bottom up: the last line names the error type and the line above points to where it happened.</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">SyntaxError</code> / <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">IndentationError</code></h4><p class="text-stone-600">Typo, missing colon, or bad spacing. The script never starts.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">NameError</code></h4><p class="text-stone-600">You used a variable that does not exist (often a typo).</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">TypeError</code></h4><p class="text-stone-600">Wrong type for an operation, like adding <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"5" + 5</code>.</p></div><div class="rounded-2xl bg-cream border border-stone-200 p-4 space-y-1"><h4 class="font-extrabold text-ink"><code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">ValueError</code></h4><p class="text-stone-600">Right type, bad content, like <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">int("abc")</code>.</p></div></div><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">try / except</code> to recover gracefully instead of crashing, which is essential when a sensor sends garbage or a cable is unplugged.</p></div>`,
            tip: "Catch specific errors like ValueError. A bare 'except:' hides real bugs.",
            codeSnippet: `raw = input("Enter distance (cm): ")

try:
    cm = float(raw)
except ValueError:
    print("That is not a number, using 0")
    cm = 0.0

print("Distance:", cm)`
          },
          {
            id: "py-4-1",
            code: "4.1",
            title: "Modules, Imports & Files (CSV Logging)",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Python ships with a huge standard library. Load a module with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">import</code>: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">time</code> for delays, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">random</code> for simulated sensors, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">math</code> for geometry, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">csv</code> for spreadsheets.</p><p>Use <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">with open(...) as f:</code> to read or write files. It closes the file automatically, even if an error occurs. Modes: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"r"</code> read, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"w"</code> overwrite, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"a"</code> append. Logging sensor data to CSV lets you graph it later in Excel.</p></div>`,
            codeSnippet: `import random, math

print(random.randint(5, 50))   # fake sensor reading
print(math.sqrt(16), math.pi)

with open("notes.txt", "w") as f:
    f.write("Run 1: 12 cm\\n")

with open("notes.txt") as f:
    for line in f:
        print(line.strip())`
          },
          {
            id: "py-4-2",
            code: "4.2",
            title: "Talking to Arduino with pyserial",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>This is where Python meets hardware. The <strong>pyserial</strong> library lets your PC or Raspberry Pi read what an Arduino prints with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Serial.println()</code>. Install it once in a terminal: <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">pip install pyserial</code>.</p><ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700"><li>Upload an Arduino sketch that runs <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">Serial.begin(9600);</code> and prints a distance every 200 ms.</li><li>Find the port: COM3 (Windows), /dev/ttyACM0 or /dev/ttyUSB0 (Linux/Raspberry Pi), /dev/cu.usbmodem... (macOS).</li><li>Close the Arduino Serial Monitor first. Only one program can use the port at a time.</li><li>Match the baud rate (9600) on both sides, then read lines in a loop.</li></ol><p class="text-sm text-stone-600">No Arduino at hand? Skip to the activity, which uses simulated readings with the same logic.</p></div>`,
            tip: "If you get 'could not open port', close the Arduino IDE Serial Monitor and check the port name in Device Manager.",
            codeSnippet: `import serial   # pip install pyserial

port = serial.Serial("COM3", 9600, timeout=1)

try:
    while True:
        line = port.readline().decode("utf-8").strip()
        if not line:
            continue
        try:
            cm = int(line)
        except ValueError:
            continue   # ignore garbage
        print("STOP" if cm < 15 else "GO", cm)
except KeyboardInterrupt:
    pass
finally:
    port.close()`
          },
          {
            id: "py-4-3",
            type: "activity",
            code: "4.3",
            title: "Activity: Robot Decision Simulator",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Put everything from Modules 1-3 together! Write a script that simulates the brain of an obstacle-avoiding robot:</p><ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700"><li>Create a function <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">decide(left, right, limit=15)</code> that returns <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"Forward"</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"Turn Left"</code>, <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"Turn Right"</code>, or <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">"Stop"</code>.</li><li>If both sides are closer than the limit, return Stop. If only the left is close, turn right. If only the right is close, turn left. Otherwise go Forward.</li><li>Store at least 5 simulated (left, right) readings in a list of tuples.</li><li>Loop through the list and print one formatted line per reading using an f-string.</li></ol><p class="text-sm text-stone-600">Bonus: count how many Stop decisions occurred and print the total at the end.</p><details class="rounded-2xl bg-cream border border-stone-200 p-4"><summary class="cursor-pointer font-bold text-xs sm:text-sm text-ink">Stuck? Click here to reveal a Reference Solution</summary><div class="mt-3 rounded-xl bg-ink text-stone-100 p-4 overflow-x-auto text-xs font-mono leading-relaxed"><pre><code>def decide(left, right, limit=15):
    if left &lt; limit and right &lt; limit:
        return "Stop"
    elif left &lt; limit:
        return "Turn Right"
    elif right &lt; limit:
        return "Turn Left"
    return "Forward"

readings = [(30, 40), (10, 40), (35, 8), (9, 11), (50, 50)]

for left, right in readings:
    print(f"L={left:&gt;3} R={right:&gt;3} -&gt; {decide(left, right)}")</code></pre></div></details></div>`
          },
          {
            id: "py-4-4",
            type: "activity",
            code: "4.4",
            title: "Activity: Sensor Data Logger (Final Project)",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Final challenge! Build a logger that records readings and saves them for analysis:</p><ol class="list-decimal pl-5 space-y-1.5 text-sm text-stone-700"><li>Write <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">read_sensor(i)</code>, which returns a simulated distance in cm. (Or use real values from pyserial if you have an Arduino.)</li><li>Open <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">log.csv</code> with <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">csv.writer</code> and write the header row <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">time_s, distance_cm, status</code>.</li><li>Loop 10 times, label each reading <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">STOP</code> if under 25 cm and <code class="px-1 py-0.5 rounded bg-stone-100 text-xs font-mono">GO</code> otherwise, and write one row per reading.</li><li>Open the file in Excel or VS Code and check that you have 11 rows (header + 10).</li></ol><details class="rounded-2xl bg-cream border border-stone-200 p-4"><summary class="cursor-pointer font-bold text-xs sm:text-sm text-ink">Stuck? Click here to reveal a Reference Solution</summary><div class="mt-3 rounded-xl bg-ink text-stone-100 p-4 overflow-x-auto text-xs font-mono leading-relaxed"><pre><code>import csv
import time

def read_sensor(i):
    return 20 + (i * 7) % 25   # simulated cm value

with open("log.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["time_s", "distance_cm", "status"])
    for i in range(10):
        cm = read_sensor(i)
        status = "STOP" if cm &lt; 25 else "GO"
        writer.writerow([i, cm, status])
        time.sleep(0.1)

print("Saved log.csv")</code></pre></div></details></div>`
          },
          {
            id: "py-4-5",
            code: "4.5",
            title: "Further Readings & Video Tutorials",
            visualHtml: `<div class="space-y-4 text-stone-700 leading-relaxed"><p>Keep leveling up your Python skills with these curated courses, video playlists, and official references:</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm"><a href="https://www.freecodecamp.org/learn/scientific-computing-with-python/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1"><p class="font-bold text-ink">freeCodeCamp: Scientific Computing with Python ↗</p><p class="text-xs text-stone-600">Free, project-based curriculum that ends with a verifiable certification.</p></a><a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1"><p class="font-bold text-ink">Official Python Tutorial ↗</p><p class="text-xs text-stone-600">The authoritative walkthrough of the language from the Python docs.</p></a><a href="https://pyserial.readthedocs.io/en/latest/shortintro.html" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1"><p class="font-bold text-ink">pyserial Short Introduction ↗</p><p class="text-xs text-stone-600">Official guide for opening ports and reading lines from Arduino.</p></a><a href="https://realpython.com/" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-cream hover:bg-gold/15 border border-stone-200 transition-colors space-y-1"><p class="font-bold text-ink">Real Python ↗</p><p class="text-xs text-stone-600">In-depth written tutorials for when you want to go beyond the basics.</p></a></div></div>`
          }
        ]
      }
    ]
  }
);
