

        (() => {
            const el = (t) => document.createElement(t);
            const $ = (id) => document.getElementById(id);
            const view = $("view");

            const chapters = {
                1: [
                    { t: "Object Literal", c: `let student = { name: "Ali", age: 26, major: "Computer Science" };\nconsole.log(student);` },
                    { t: "Dot Notation", c: `let student = { name: "Ali", age: 20 };\nconsole.log("Name:", student.name);\nconsole.log("Age:", student.age);` },
                    { t: "Object Method", c: `let student = {\n  name: "yasiin",\n  greet: function() {\n    console.log("Hello, my name is " + this.name);\n  }\n};\nstudent.greet();` }
                ],
                2: [
                    { t: "Arrow Function", c: `const greet = (name) => "Hello " + name;\nconsole.log(greet("yasiin"));` },
                    { t: "IIFE", c: `(function() {\n  console.log("I run immediately!");\n})();` }
                ],
                3: [
                    { t: "DOM Styling", c: `console.log("Example: document.body.style.backgroundColor = 'blue'");` }
                ]
            };

            const pages = ["HOME", "COURSES", "ABOUT", "CONTACT"];
            pages.forEach(p => {
                const btn = el("button");
                btn.textContent = p;
                btn.onclick = () => go(p);
                $("navbar").append(btn);

                const sBtn = el("div");
                sBtn.textContent = p;
                sBtn.onclick = () => { go(p); toggleSidebar(); };
                $("sidebar").append(sBtn);
            });

            window.toggleSidebar = () => {
                const sb = $("sidebar");
                sb.style.left = sb.style.left === "0px" ? "-280px" : "0px";
            };

            function go(p) {
                view.innerHTML = "";
                if(p === "HOME") home();
                else if(p === "COURSES") courses();
                else if(p === "ABOUT") about();
                else if(p === "CONTACT") contact();
            }

            function home() {
                view.innerHTML = `
                    <div class="card" style="text-align:center">
                        <h2 style="font-size:2.5rem">Welcome Back!</h2>
                        <p style="color:var(--text-muted); font-size:1.2rem; margin: 20px 0;">Learning JavaScript is now more interactive and stylish.</p>
                        <button class="run-btn" onclick="go('COURSES')">Explore Courses →</button>
                    </div>
                `;
            }

            function courses() {
                view.innerHTML = "<h2>Available Modules</h2><br>";
                const titles = { 1: "CHEP 7 Object Oriented JS", 2: "CHEP 8 Advanced Functions", 3: "CHEP 9 DOM Mastery" };
                [1,2,3].forEach(ch => {
                    const b = el("button");
                    b.textContent = titles[ch];
                    b.className = "run-btn";
                    b.style.marginRight = "10px";
                    b.onclick = () => renderChapter(ch);
                    view.append(b);
                });
            }

            function renderChapter(ch) {
                view.innerHTML = `<h2>Chapter ${ch}</h2><br>`;
                chapters[ch].forEach(item => {
                    const card = el("div");
                    card.className = "card";
                    card.innerHTML = `<h3>${item.t}</h3><pre><code>${item.c}</code></pre>`;
                    
                    const output = el("div");
                    output.className = "output";
                    output.textContent = "Output will appear here...";

                    const btn = el("button");
                    btn.className = "run-btn";
                    btn.innerHTML = "▶ Run Example";
                    btn.onclick = () => {
                        output.textContent = "";
                        try {
                            const logger = { log: (...a) => {
                                output.textContent += a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : x).join(" ") + "\n";
                            }};
                            new Function("console", item.c)(logger);
                        } catch(e) { output.textContent = "Error: " + e; }
                    };

                    card.append(btn, output);
                    view.append(card);
                });
            }

            function about() {
                view.innerHTML = `
                    <div class="card about-grid">
                        <img src="yahye.jpeg" class="profile-img" onerror="this.src='https://via.placeholder.com/250'">
                        <div>
                            <h2> yahye bishaar ahmed</h2>
                            <p style="margin:10px 0;"><b>ID:</b> CS1501006 | <b>University:</b> Jazeera (B15A)</p>
                            <p>I am a passionate developer skilled in A+, C++, and PYTHON. This platform is my playground for modern web experiments.</p>
                            <p style="margin-top:10px; color:var(--accent)"> yahyebi63@gmail.com</p>
                        </div>
                    </div>
                `;
            }

            function contact() {
                view.innerHTML = `
                    <div class="card" style="max-width:600px; margin:auto">
                        <h2>Get In Touch</h2>
                        <form id="cf">
                            <input id="n" type="text" placeholder="Full Name" required>
                            <input id="e" type="email" placeholder="Email Address" required>
                            <textarea id="m" rows="5" placeholder="Your Message" required></textarea>
                            <button type="submit" class="run-btn" style="width:100%">Send Message</button>
                        </form>
                    </div>
                `;
                setTimeout(() => {
                    if($("cf")) {
                        $("cf").onsubmit = (e) => { 
                            e.preventDefault(); 
                            alert("Thanks yahye! Message sent successfully."); 
                        };
                    }
                }, 100);
            }

            home();
        })();
   