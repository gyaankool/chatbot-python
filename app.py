from flask import Flask, render_template, request, jsonify
import os
from dotenv import load_dotenv
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.vectorstores import FAISS
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA
from langchain.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
import logging

load_dotenv()
app = Flask(__name__)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Path to store the FAISS vector database
VECTOR_DB_PATH = "vector_db"

# Multiple PDFs by language - now focused on Python programming
PDF_PATHS = {
    
    "English": ["pdfs/python.pdf"],
    "Hindi": ["pdfs/python.pdf"],
    "Kannada": ["pdfs/python.pdf"],
    "Telugu": ["pdfs/python.pdf"],
    "Tamil": ["pdfs/python.pdf"],
    "Marathi": ["pdfs/python.pdf"],
}

def create_vector_db(language):
    pdf_paths = PDF_PATHS.get(language)
    if not pdf_paths:
        logger.error(f"Language {language} not found in PDF_PATHS")
        return None

    documents = []
    for pdf_path in pdf_paths:
        abs_path = os.path.join(os.getcwd(), pdf_path)
        if os.path.exists(abs_path):
            logger.info(f"Loading PDF: {abs_path}")
            try:
                loader = PyPDFLoader(abs_path)
                loaded_docs = loader.load()
                logger.info(f"Loaded {len(loaded_docs)} documents from {abs_path}")
                print(f"Loaded {len(loaded_docs)} documents from {abs_path}")
                documents.extend(loaded_docs)
            except Exception as e:
                logger.error(f"Error loading {abs_path}: {e}")
                print(f"Error loading {abs_path}: {e}")
        else:
            logger.warning(f"Missing PDF: {abs_path}")
            print(f"Missing PDF: {abs_path}")

    if not documents:
        logger.error("No valid PDFs found, cannot create vector DB.")
        print("No valid PDFs found, cannot create vector DB.")
        return None

    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    chunks = text_splitter.split_documents(documents)
    logger.info(f"Split into {len(chunks)} chunks.")
    print(f"Split into {len(chunks)} chunks.")

    embeddings = OpenAIEmbeddings()
    vector_db = FAISS.from_documents(chunks, embeddings)

    vector_db.save_local(VECTOR_DB_PATH)
    logger.info("Vector DB saved successfully.")
    print("Vector DB saved successfully.")
    return vector_db

def load_or_create_vector_db(language):
    if os.path.exists(VECTOR_DB_PATH):
        logger.info("Loading existing vector DB...")
        try:
            return FAISS.load_local(VECTOR_DB_PATH, OpenAIEmbeddings(), allow_dangerous_deserialization=True)
        except Exception as e:
            logger.error(f"Error loading vector DB: {e}")
            return create_vector_db(language)
    else:
        logger.info("Creating new vector DB...")
        return create_vector_db(language)

def get_instruction_prompt(question):
    # Always return a brief instruction
    return "Answer in 2-3 sentences, focusing only on the most important points. Use **bold** for key terms."

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        logger.info("Received Python programming chat request")
        data = request.get_json()
        print(data)
        language = data.get("language")
        question = data.get("question")
        
        if not language or not question:
            return jsonify({"answer": "Please provide both language and question."}), 400
        
        logger.info(f"Language: {language}, Question: {question}")

        vector_db = load_or_create_vector_db(language)
        if not vector_db:
            return jsonify({"answer": f"❌ Unable to load Python programming documents for {language}. Please check if the PDF files are available."})

        # Get appropriate instruction based on question
        instruction = get_instruction_prompt(question)
        
        # Create comprehensive prompt for Python programming
        prompt = f"""
You are an AI Python Programming Tutor helping a student learn Python programming in {language}. 

{instruction}

Student's Question: {question}

Please provide a helpful, educational response about Python programming that:
- Is clear and easy to understand for programming beginners
- Uses appropriate language level for students learning to code
- Includes relevant Python code examples when helpful
- Encourages hands-on practice and experimentation
- Maintains a supportive and encouraging tone
- Focuses on practical programming concepts
- Explains both the "what" and "why" of Python concepts

Answer in the same language as the question if possible, or in English if the question is in English.
When providing code examples, format them clearly and explain what each part does.
"""

        qa_chain = RetrievalQA.from_chain_type(
            llm=ChatOpenAI(model_name="gpt-4o-mini", temperature=0.7),
            chain_type="stuff",
            retriever=vector_db.as_retriever(search_kwargs={"k": 5})
        )

        response = qa_chain.run(prompt)
        
        # Clean up response
        response = response.strip()
        if not response:
            response = "I apologize, but I couldn't find specific information about that Python programming concept in the available documents. Please try rephrasing your question or ask about a different Python topic."
        
        logger.info("Python programming response generated successfully")
        return jsonify({"answer": response})
        
    except Exception as e:
        logger.error(f"Error in Python programming chat endpoint: {e}")
        return jsonify({"answer": "I apologize, but I encountered an error while processing your Python programming question. Please try again or rephrase your question."}), 500

@app.route("/health")
def health_check():
    return jsonify({"status": "healthy", "message": "Python AI Tutor is running"})

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    logger.info(f"Starting Python AI Tutor on port {port}")
    app.run(debug=True, host="0.0.0.0", port=port)
