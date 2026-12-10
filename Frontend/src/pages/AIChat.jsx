import axios from 'axios'
import{Button} from '../components/ui/button'
import { Textarea } from '../components/ui/textarea'
import { useState } from 'react'
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const AIChat = () => {

    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const API = 'https://mern-stack-jr5i.onrender.com';
    const getAnswer = async(e) =>{
        e.preventDefault();
        setAnswer('');
        try{
            const response = await axios.post(`${API}/chat/ask`,{question});
            setAnswer(response.data.message);

        }catch(err){
            console.log(err);
        }

        setQuestion('');
    }

  return (
    <div>
        <form>
            <h1>AI Chat</h1>
            <Textarea
             placeholder='Ask your question'
             value = {question}
             onChange = {(e)=>setQuestion(e.target.value)} />
            <Button onClick = {(e)=>getAnswer(e)}>Send🚀🚀🚀</Button>
        </form>
        {answer &&
            <div>
                <h1>AI-Response</h1>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
                </div>      

        }

    </div>
  )
}

export default AIChat
