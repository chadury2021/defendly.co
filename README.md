# **Legal AI – Proof of Concept**

## **Overview**

We are building a next-generation legal assistant designed to empower users without a legal background to navigate and understand complex documents. Instead of relying on costly professional consultation for every question, users should be able to obtain accurate, contextualized guidance quickly and reliably.

This repository contains our proof of concept (PoC), built on top of OpenAI’s GPT-5. While the system demonstrates strong performance with short and unambiguous texts, our work highlights important limitations of current large language models (LLMs) in real legal use cases.

---

## **Where Current Models Fall Short**

1. **Long Documents (bigger than the context window)**

    * *Issue:* Some legal texts are simply too large to fit into the model’s context window. For example, comprehensive statutes such as *Public Law 116–260* or *Public Law 110–246* cannot be processed in their entirety. Splitting them into chunks, as commonly done in RAG systems, often degrades accuracy and leads to fragmented or inconsistent answers.
    * *Example:* When attempting to process large documents, we encountered the problem of fitting the entire document into memory, and when splitting it, we encountered the problem of inconsistency between the parts.

2. **Long Documents (conflicting information)**

    * *Issue:* Even when a long document fits entirely into the model’s context window, the model may still fail to answer accurately if multiple facts either complement or contradict each other. It often selects one fact without acknowledging the conflict.
    * *Example:* We modified *Public Law 118–50* to include an additional section naming the president of Iran. When asked, *“Who is the president of Iran?”* the model confidently answered:

      > *Ebrahim Raisi \[1]*

      When challenged, it acknowledged another reference:

      > *You’re right that one section names Mahmoud Ahmadinejad as Iran’s president \[1]. But elsewhere the document identifies Ebrahim Raisi as Iran’s president \[1]. These conflicting references mean the answer cannot be determined from the provided documents.*

      This shows that the model struggles to reconcile contradictions or highlight uncertainty, instead of providing a structured explanation of conflicting evidence.

