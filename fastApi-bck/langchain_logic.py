# langchain_logic.py

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
import os

def get_chatbot_response(user_question: str) -> str:
    """
    Yeh function user ka sawal leta hai aur chatbot ka jawab deta hai.
    """
    model = ChatGroq(model="llama-3.3-70b-versatile", temperature=0.7)

    prompt_template = ChatPromptTemplate.from_messages(
        [
            ("system", "Aap ek friendly aur helpful assistant ho jo hamesha Hindi ya Hinglish mein jawab deta hai."),
            ("user", "{question}"),
        ]
    )

    output_parser = StrOutputParser()
    chain = prompt_template | model | output_parser

    try:
        response = chain.invoke({"question": user_question})
        return response
    except Exception as e:
        print(f"Error: {e}")
        return "Maaf karna, kuch gadbad ho gayi hai. Baad mein try karein."