---
title: "Research"
seoTitle: "Research & Engineering — Nikola Selić | Information Retrieval, LLMs & Security"
description: "Nikola Selić’s work on hybrid search, table retrieval for Text-to-SQL, multilingual model evaluation, and security tools for code review and Linux kernel patches."
menu:
  main:
    weight: 2
---

<h1 class="section-title">Research</h1>
<p class="home-lead">I study how search systems find evidence in text and tables. My work spans hybrid search, table retrieval for language models and the evaluation of multilingual AI systems.</p>
<nav class="card-links" aria-label="Research topics"><a href="#hybrid-retrieval">Retrieval</a> · <a href="#pluramath">LLM evaluation</a> · <a href="#applied-ai">Applied AI &amp; security</a> · <a href="#computer-vision">Computer vision</a></nav>

<div class="research-list">
  <article class="research-project" id="hybrid-retrieval">
    <p class="card-label">Master’s thesis · TUM · August 2026 · Grade 1.0</p>
    <h2>Hybrid retrieval for exact terms and semantic matches</h2>
    <p>Imagine searching for a repair manual. The manual may describe the fault in different words, but the model number needs to match exactly. My thesis explored whether lexical matching could recover relevant documents that dense retrieval missed.</p>
    <p>I evaluated hybrid retrieval using recall to measure the share of relevant documents found and nDCG@10 to assess the order of the top ten results.</p>
    <p><a href="https://soc.cit.tum.de/persons/jakob-sturm/" target="_blank" rel="noopener noreferrer">Jakob Sturm</a> and <a href="https://www.professoren.tum.de/groh-georg" target="_blank" rel="noopener noreferrer">Prof. Dr. Georg Groh</a> supervised the work at <a href="https://soc.cit.tum.de/" target="_blank" rel="noopener noreferrer">TUM Social Computing</a>. I’m preparing a manuscript based on the thesis.</p>
    <p class="card-links"><a href="/news/hybrid-retrieval-thesis/">Thesis update</a></p>
  </article>

  <article class="research-project" id="cwi-research-stay">
    <p class="card-label">Visiting research student · CWI, Amsterdam · August–September 2025</p>
    <h2>Table retrieval for Text-to-SQL</h2>
    <p>How do you find the right database table when a question and the column names use different words? I designed retrieval methods based on table structure and built evaluations for table retrieval and Text-to-SQL using TARGET, BEAVER, Spider and BIRD.</p>
    <p>I worked with Prof. Madelon Hulsebos and Daniel Gomm in the <a href="https://trl-lab.github.io/" target="_blank" rel="noopener noreferrer">TRL Lab</a> at <a href="https://www.cwi.nl/en/" target="_blank" rel="noopener noreferrer">Centrum Wiskunde &amp; Informatica (CWI)</a>.</p>
    <p class="card-links"><a href="https://trl-lab.github.io/people/" target="_blank" rel="noopener noreferrer">Lab members</a> · <a href="/news/cwi-research-stay/">Research stay</a></p>
  </article>

  <article class="research-project" id="pluramath">
    <p class="card-label">MathNLP at EMNLP 2026 · Workshop poster</p>
    <h2>PluraMath and multilingual mathematical reasoning</h2>
    <p>I co-authored the PluraMath paper and contributed Serbian data. We evaluated 27 language models on math problems across 18 underrepresented languages. The models generally scored lower in these languages than in high-resource languages.</p>
    <p class="card-links"><a href="https://tum-nlp.github.io/pluramath/" target="_blank" rel="noopener noreferrer">Project</a> · <a href="https://arxiv.org/abs/2607.05992" target="_blank" rel="noopener noreferrer">Preprint</a> · <a href="https://github.com/TUM-NLP/pluramath" target="_blank" rel="noopener noreferrer">Code</a> · <a href="https://huggingface.co/datasets/tum-nlp/PluraMath" target="_blank" rel="noopener noreferrer">Dataset</a> · <a href="https://sites.google.com/view/mathnlp2026/programme" target="_blank" rel="noopener noreferrer">Poster session 1</a></p>
  </article>
</div>

<h2 class="section-title" id="applied-ai">Applied AI &amp; security</h2>

<div class="research-list">
  <article class="research-project" id="twinu-product-assistant">
    <p class="card-label">Founding Core Engineer · twinu · 2022, 2023–2024</p>
    <h2>Product questions in a digital product passport</h2>
    <p>“How can I trade in this product?” At twinu, I built a retrieval-augmented generation (RAG) assistant for questions like this. Product owners used it in production during my time on the team.</p>
    <p>A manual describes a product model. A repair record belongs to one particular item. I used embeddings to search manuals and product documents, then added metadata from the product record to the model’s prompt. The assistant could also draw on the item’s repair and refurbishment history.</p>
    <p>I owned the web front end and native apps and managed the <a href="https://www.stardog.com/" target="_blank" rel="noopener noreferrer">Stardog</a> knowledge graph. Our team used <a href="https://azure.microsoft.com/en-us/" target="_blank" rel="noopener noreferrer">Microsoft Azure</a> and tested SPARQL queries from the TypeScript backend.</p>
    <p class="card-links"><a href="https://ec.europa.eu/digital-building-blocks/sites/download/attachments/634979024/European%20Blockchain%20Sandbox%20-%20Best%20practices%20report%20-%20Part%20A%20-%20dec.%202023.pdf?api=v2&amp;modificationDate=1707389806964&amp;version=2#page=70" target="_blank" rel="noopener noreferrer">European Blockchain Sandbox report (PDF, p. 70)</a> · <a href="https://community.stardog.com/t/open-sparql-endpoint-for-external-access-comunica-ldkit/4571" target="_blank" rel="noopener noreferrer">Alexis Gamboa on querying Stardog</a></p>
  </article>

  <article class="research-project" id="firebolt-sast">
    <p class="card-label">Software engineering intern · Firebolt · 2025</p>
    <h2>LLM-assisted static analysis for code review</h2>
    <p>My mentor and I designed a static application security testing (SAST) tool at <a href="https://www.firebolt.io/" target="_blank" rel="noopener noreferrer">Firebolt</a>. Drawing on <a href="https://arxiv.org/abs/2405.17238" target="_blank" rel="noopener noreferrer">IRIS</a>, I used language models to help developers assess findings and fix vulnerabilities in C++, Go and Python.</p>
    <p>I implemented the tool, integrated it into code review and handed it over to the engineering team. Multiple teams adopted it, replacing a paid service and reducing annual costs.</p>
    <p class="card-links"><a href="/news/firebolt/">Internship note</a></p>
  </article>

  <article class="research-project" id="aws-kaos">
    <p class="card-label">Software engineer intern · AWS EC2 KaOS · 2022–2023</p>
    <h2>Prioritizing Linux kernel security patches</h2>
    <p>At <a href="https://aws.amazon.com/" target="_blank" rel="noopener noreferrer">AWS</a>, I proposed, designed and deployed an internal service to help engineers decide which upstream Linux kernel patches to review first. It used NLP to identify security fixes and classifiers trained on CVE data to rank them by risk.</p>
    <p>I built the service with AWS Lambda and Amazon DynamoDB. Amazon SNS sent review requests to engineers and routed their decisions back to the service.</p>
    <p class="card-links"><a href="/news/started-at-amazon-web-services/">AWS note</a></p>
  </article>
</div>

<h2 class="section-title" id="computer-vision">Computer vision</h2>

<div class="research-list">
  <article class="research-project" id="clinical-cv">
    <p class="card-label">Student research assistant · TUM and Deutsches Herzzentrum München · 2024–2025</p>
    <h2>Monitoring patient recovery from clinical video</h2>
    <p>I labeled clinical videos and trained models to recognize patient behavior. I compared their predictions with readings from medical devices. <a href="https://mvp.in.tum.de/group/KaiWu.html" target="_blank" rel="noopener noreferrer">Kai Wu</a> supervised my work in the <a href="https://mvp.in.tum.de/" target="_blank" rel="noopener noreferrer">Machine Vision and Perception Group (MVP)</a>.</p>
  </article>

  <article class="research-project" id="x-ray-orientation">
    <p class="card-label">Student paper · TELFOR 2020</p>
    <h2>Transfer learning for X-ray image orientation detection</h2>
    <p>Nikola Selić and Jovana Lazarević</p>
    <p class="card-links"><a href="https://2020.telfor.rs/radovi?lang=en" target="_blank" rel="noopener noreferrer">Conference program · Student paper 11.1</a></p>
  </article>
</div>
