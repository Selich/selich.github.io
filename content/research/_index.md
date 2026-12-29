---
title: "Research"
seoTitle: "Research & Engineering — Nikola Selić | Information Retrieval, LLMs & Security"
description: "Research and engineering by Nikola Selić on hybrid retrieval, table retrieval for Text-to-SQL, multilingual LLM evaluation, LLM-assisted SAST, and reliable AI systems."
menu:
  main:
    weight: 2
---

<h1 class="section-title">Research</h1>

<div class="research-list">
  <article class="research-project" id="hybrid-retrieval">
    <p class="card-label">Master’s Thesis · TUM · 2026 · Grade 1.0</p>
    <h2>Hybrid Retrieval</h2>
    <p>Master’s thesis supervised by <a href="https://soc.cit.tum.de/persons/jakob-sturm/" target="_blank" rel="noopener noreferrer">Jakob Sturm</a> and <a href="https://www.professoren.tum.de/groh-georg" target="_blank" rel="noopener noreferrer">Prof. Dr. Georg Groh</a> (<a href="https://soc.cit.tum.de/" target="_blank" rel="noopener noreferrer">TUM Social Computing</a>) investigating how hybrid retrieval can overcome the limitations of standalone dense retrievers. Completed in August 2026 (grade 1.0); manuscript currently in preparation.</p>
    <p class="card-links"><a href="/news/hybrid-retrieval-thesis/">Thesis update</a></p>
  </article>

  <article class="research-project" id="cwi-research-stay">
    <p class="card-label">Research Collaboration &amp; Stay · CWI / TRL Lab · 2025</p>
    <h2>Retrieval for Structured Data and Text-to-SQL</h2>
    <p>Research stay at <a href="https://www.cwi.nl/en/" target="_blank" rel="noopener noreferrer">Centrum Wiskunde &amp; Informatica (CWI)</a> in Amsterdam (August–September 2025) in the <a href="https://trl-lab.github.io/" target="_blank" rel="noopener noreferrer">TRL Lab</a> with Prof. Madelon Hulsebos and Daniel Gomm designing structural table-retrieval methods and benchmark evaluations for Text-to-SQL and table retrieval on TARGET, BEAVER, Spider, and BIRD.</p>
    <p class="card-links"><a href="https://trl-lab.github.io/people/" target="_blank" rel="noopener noreferrer">TRL Lab</a> · <a href="/news/cwi-research-stay/">Research stay</a></p>
  </article>

  <article class="research-project" id="pluramath">
    <p class="card-label">Preprint · Multilingual LLM Evaluation · 2026</p>
    <h2>PluraMath</h2>
    <p><strong>PluraMath: Extending Mathematical Reasoning Evaluation Beyond High-Resource Languages</strong> introduces a human-curated benchmark covering 18 underrepresented languages and evaluates 27 reasoning LLMs. I contributed as a co-author and Serbian-language contributor.</p>
    <p class="card-links"><a href="https://arxiv.org/abs/2607.05992" target="_blank" rel="noopener noreferrer">Paper</a> · <a href="https://github.com/TUM-NLP/pluramath" target="_blank" rel="noopener noreferrer">Code</a> · <a href="https://huggingface.co/datasets/tum-nlp/PluraMath" target="_blank" rel="noopener noreferrer">Dataset</a></p>
  </article>

  <article class="research-project" id="clinical-cv">
    <p class="card-label">Student Research Assistant · TUM MVP Group / Deutsches Herzzentrum München · 2024–2025</p>
    <h2>Clinical Computer Vision for Patient Recovery</h2>
    <p>Worked with <a href="https://mvp.in.tum.de/group/KaiWu.html" target="_blank" rel="noopener noreferrer">Kai Wu</a> in the <a href="https://mvp.in.tum.de/" target="_blank" rel="noopener noreferrer">Machine Vision and Perception Group (MVP)</a> at <a href="https://www.tum.de/" target="_blank" rel="noopener noreferrer">TUM</a> / <a href="https://www.deutsches-herzzentrum-muenchen.de/" target="_blank" rel="noopener noreferrer">Deutsches Herzzentrum München</a>: curated labeled clinical datasets and trained computer-vision models for patient-recovery monitoring, analyzing patient behavior and correlating model predictions with medical-device sensor data.</p>
  </article>
</div>

<h2 class="section-title">Applied AI, Security &amp; Systems</h2>

<div class="research-list">
  <article class="research-project" id="twinu-product-assistant">
    <p class="card-label">Core Engineer · twinu</p>
    <h2>Answering questions about a specific product</h2>
    <p>“How can I trade in this product?” At twinu, I built a retrieval-augmented generation (RAG) assistant that could answer questions about the specific item in an owner’s digital product passport.</p>
    <p>When the app requested a product record, the backend looked it up in the database. I added the product metadata to the model’s prompt and used embeddings to search product documents and manuals by meaning. The assistant could also use the item’s repair and refurbishment history.</p>
    <p>I owned the web front end and native apps and was responsible for the <a href="https://www.stardog.com/" target="_blank" rel="noopener noreferrer">Stardog</a> knowledge graph. Our team used <a href="https://azure.microsoft.com/en-us/" target="_blank" rel="noopener noreferrer">Microsoft Azure</a>. We also tested SPARQL queries against the graph from our TypeScript backend.</p>
    <p class="card-links"><a href="https://ec.europa.eu/digital-building-blocks/sites/download/attachments/634979024/European%20Blockchain%20Sandbox%20-%20Best%20practices%20report%20-%20Part%20A%20-%20dec.%202023.pdf?api=v2&amp;modificationDate=1707389806964&amp;version=2#page=70" target="_blank" rel="noopener noreferrer">European Blockchain Sandbox report (PDF, p. 70)</a> · <a href="https://community.stardog.com/t/open-sparql-endpoint-for-external-access-comunica-ldkit/4571" target="_blank" rel="noopener noreferrer">Alexis Gamboa on querying Stardog</a></p>
  </article>

  <article class="research-project" id="firebolt-sast">
    <p class="card-label">Software Engineering Intern · Firebolt (now part of MongoDB) · 2025</p>
    <h2>LLM-Assisted Static Analysis (SAST)</h2>
    <p>At <a href="https://www.firebolt.io/" target="_blank" rel="noopener noreferrer">Firebolt</a>, my mentor and I designed a static application security testing (SAST) tool. Drawing on <a href="https://arxiv.org/abs/2405.17238" target="_blank" rel="noopener noreferrer">IRIS</a>, I combined static analysis with LLM-assisted code review for C++, Go and Python. Multiple engineering teams adopted the tool, which replaced a paid service and reduced annual costs.</p>
    <p class="card-links"><a href="/news/firebolt/">Internship note</a></p>
  </article>

  <article class="research-project" id="aws-kaos">
    <p class="card-label">Software Engineer Intern · AWS EC2 KaOS · 2022–2023</p>
    <h2>Linux Kernel-Security Patch Automation</h2>
    <p>At <a href="https://aws.amazon.com/" target="_blank" rel="noopener noreferrer">AWS</a>, I took a Linux kernel patching service from proposal to internal production deployment. I built it with AWS Lambda and Amazon DynamoDB. It identified upstream security fixes with NLP and ranked patches by risk using classifiers trained on CVE data. Amazon SNS sent review requests to engineers and routed their decisions back to the service.</p>
    <p class="card-links"><a href="/news/started-at-amazon-web-services/">AWS note</a></p>
  </article>
</div>
