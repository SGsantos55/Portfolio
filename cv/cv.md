# Santosh Gadtaula

**Python Developer & AI Engineer**
Kathmandu, Nepal · +977 9761774926 · santosgadtaula@gmail.com · [LinkedIn](https://www.linkedin.com/in/santosh-gadtaula-b928632b0/) · [GitHub](https://github.com/SGsantos55)

## About

AI engineer focused on building LLM-powered applications, studying Electronics, Communication & Information Engineering at Thapathali Campus. I work with LangChain and LangGraph to design multi-step RAG and agent pipelines, including corrective and self-reflective workflows that check and improve their own output. I focus on what happens after the first version: observability and tracing, understanding why a pipeline behaved the way it did, and evolving workflows safely in production with LLMOps practices. A Python backend foundation in Django and Flask, plus hands-on machine learning and deep learning, lets me take these systems from model to working application. I care about grounded, reliable AI and building things that are useful.

## Skills

**AI & LLM:** LangChain, LangGraph, RAG, AI Agents, LangSmith, LLM Observability & Tracing, n8n, MLOps, LLMOps
**Machine Learning:** CNN, Deep Learning, Scikit-learn, NumPy, Pandas, Matplotlib, Mel Spectrograms
**Languages:** Python, C, C++
**Backend & Data:** Django, Flask, Streamlit, REST APIs, PostgreSQL, MySQL, SQLite
**Frontend:** HTML, CSS
**Tools:** Git, GitHub, Docker, Linux, Jupyter Notebook

## Experience

**Lead Research Associate** — Tenser Thapathali · May 2026 – Present
**Research Advocate** — Tenser Thapathali · Dec 2025 – Apr 2026

**Python Django Development Intern** — IT Together (Remote) · Feb 2026 – May 2026
- Built backend features with Python, Django and Django REST Framework, including RESTful APIs
- Worked with PostgreSQL, MySQL and SQLite databases
- Implemented authentication and authorization, and wrote tests and debugged issues

## Projects

**CRAG PDF Chat** — Corrective RAG with LangGraph · [Live demo](https://crag-pdf-chat.streamlit.app/) · [GitHub](https://github.com/SGsantos55/crag-pdf-chat)
- Built a LangGraph pipeline that grades every retrieved chunk from 0.0 to 1.0 and routes on a CORRECT, AMBIGUOUS or INCORRECT verdict
- Rewrites the query and falls back to Tavily web search when the PDF is not enough, then filters context sentence by sentence before answering
- Used Pydantic structured output for routing decisions; Chroma, all-MiniLM-L6-v2 embeddings, Groq and Streamlit; deployed on Streamlit Community Cloud

**Expense Tracker** — Full-stack personal finance app · [Live demo](https://expense-tracker-sg-f501.vercel.app/)
- Built with Flask, PostgreSQL and Google OAuth: expenses, income, budgets, period comparisons, and Excel and PDF exports
- Added a grounded AI layer with LangGraph and Groq: Python computes all figures with Decimal, and Pydantic validation rejects AI output with numbers not in the source facts, with deterministic fallbacks
- About 340 automated tests across 15 test files

**LoRa Network for Forest Monitoring** — Group minor project · [Video](https://youtu.be/IdxKxiLiSck)
- Built a TinyML CNN on log-Mel spectrograms to detect chainsaw, gunshot, axe and handsaw sounds on an ESP32-S3: 88.9% accuracy and 0.984 micro-averaged AUC-ROC on the FSC22 test split
- Combined temperature, humidity and gas readings into a fire-risk score, and relayed alerts over LDSE multi-hop LoRa to a Firebase dashboard
- ns-3 simulation: over 95% packet delivery at 3 km versus roughly 60% for single-hop LoRaWAN, with 42% lower network energy use

**LangChain** — Learning projects · [GitHub](https://github.com/SGsantos55/Langchain)
- Hands-on projects built while learning LangChain, covering prompt chains, serving LLMs as REST APIs, Retrieval-Augmented Generation (RAG), and tool-using agents

## Education

**B.E. Electronics, Communication & Information Engineering** — Thapathali Campus, Tribhuvan University

## Certificates

- [Become a Python Master](https://programiz.pro/certificates/detail/4A16B6A98D8C) — Programiz, Apr 2026
- [Python Interview Questions](https://programiz.pro/certificates/detail/1FDE03017778) — Programiz, Apr 2026
- [Learn Python Intermediate](https://programiz.pro/certificates/detail/44C1F6A3A1B6) — Programiz, Mar 2026
- [Learn Python Basics](https://programiz.pro/certificates/detail/794DC74BA96A) — Programiz, Mar 2026
- [Generative AI Mastermind](https://drive.google.com/file/d/1mgpFWUEzNCeu7poIkzz8J0VsaVbfkdFw/view?usp=sharing) — Outskill, Feb 2026
- [Supervised Machine Learning: Regression and Classification](https://www.coursera.org/account/accomplishments/certificate/DYYOCA48EQ9O) — Coursera, Oct 2024
