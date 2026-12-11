---
title: "My Internship Experience at International Centre for Free and Open Source Software, Trivandrum"
date: 2026-12-11
summary: A summer building Karyadhyaksha, a Malayalam document assistant, and learning to trace AI answers back to their source pages.
originalUrl: https://medium.com/@godlykmathews/my-internship-experience-at-international-centre-for-free-and-open-source-software-trivandrum-212eaad77a54
---

“ഈ അപേക്ഷ എവിടെ കൊടുക്കണം?” Where do I submit this application?

That’s the kind of question you’d ask someone at an office counter. If they know the answer, it takes about ten seconds. If they send you a scanned PDF, well, there goes your afternoon.

From June 8 to July 16, 2026, I was a summer intern in the Language Technology Department at ICFOSS in Thiruvananthapuram. My main project, **Karyadhyaksha**, started with an idea I liked immediately. You should be able to ask a question like that in Malayalam, by typing or speaking, and get an answer with a link to the page it came from.

I speak Malayalam every day. I also spend a fair amount of time writing Python. This internship gave me a chance to find out what happens when those two parts of my life meet inside a scanned government document.

The answer involves a surprising amount of time looking at spaces.

A scanned page is an image, so the first step was getting the text out using OCR. Then came the cleanup. Two Malayalam words could look identical on my screen and still be represented differently underneath. An invisible character or an extra space was easy for me to read past. Getting the software to handle those differences took deliberate work.

Once the text was usable, I split it into searchable passages and kept track of the page each one came from. When someone asked a question, Karyadhyaksha would look for relevant passages and use them to answer. That page link became my favourite part of the project. I could click it, read the original Malayalam, and judge the answer for myself.

It also changed how I debug things. If an answer looked odd, I learned to work backwards. Which passage had the assistant picked? What text had the OCR actually extracted? Sometimes the most productive thing I could do with an AI project was open the PDF and read it myself.

There was more to those weeks than Karyadhyaksha. I helped prepare handwritten Malayalam data, worked on annotation, and set up local models with Ollama and Open WebUI. I also got to team up with fellow interns Ajay Dhanesh and Sanjay Babu for hackathon work. We split up tasks, brought the pieces together, and figured out how to explain what we’d built. I’m glad that was part of the summer too.

Thanks to the Language Technology team at ICFOSS, my mentors, and the people I got to build alongside. I came home with a new habit. Whenever an AI gives me a very confident answer about a document, my first thought is now a very Malayalam one.

“ഏത് പേജിൽ?” Which page?

~ [Godly K Mathews](https://godlykmathews.tech/)
