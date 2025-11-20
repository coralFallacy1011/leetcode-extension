const Groq = require('groq-sdk');

class GroqClient {
  constructor() {
    this.client = new Groq({
      apiKey: process.env.GROQ_API_KEY || ''
    });
    // Use environment variable for model, or default to a current model
    this.model = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
  }

  async generateResponse(prompt, systemPrompt = '') {
    try {
      const messages = [];
      
      if (systemPrompt) {
        messages.push({
          role: 'system',
          content: systemPrompt
        });
      }
      
      messages.push({
        role: 'user',
        content: prompt
      });

      const completion = await this.client.chat.completions.create({
        messages: messages,
        model: this.model,
        temperature: 0.7,
        max_tokens: 2000,
      });

      return completion.choices[0]?.message?.content || 'No response generated';
    } catch (error) {
      console.error('Groq API Error:', error);
      throw new Error(`Failed to generate response: ${error.message}`);
    }
  }

  async getHint(problemTitle, problemDescription) {
    const systemPrompt = `You are an expert coding tutor helping students solve LeetCode problems. 
Provide helpful hints that guide the student toward the solution without giving away the answer completely.
Be encouraging and educational.`;

    const prompt = `Problem: ${problemTitle}

Description: ${problemDescription}

Provide a helpful hint that guides toward the solution. Don't give away the complete answer, but help the student think through the approach.`;

    return await this.generateResponse(prompt, systemPrompt);
  }

  async explainSolution(problemTitle, problemDescription, code) {
    const systemPrompt = `You are an expert coding tutor. Explain solutions clearly and thoroughly, 
breaking down complex concepts into understandable parts.`;

    const prompt = `Problem: ${problemTitle}

Description: ${problemDescription}

Code to explain:
\`\`\`
${code}
\`\`\`

Provide a detailed explanation of how this solution works, including:
1. The overall approach/algorithm
2. Step-by-step breakdown
3. Time and space complexity
4. Key concepts used`;

    return await this.generateResponse(prompt, systemPrompt);
  }

  async optimizeCode(problemTitle, problemDescription, code) {
    const systemPrompt = `You are an expert code reviewer and optimizer. Analyze code and suggest 
improvements for better performance, readability, and best practices.`;

    const prompt = `Problem: ${problemTitle}

Description: ${problemDescription}

Current code:
\`\`\`
${code}
\`\`\`

Analyze this code and provide:
1. Optimized version with improvements
2. Explanation of what was optimized and why
3. Time/space complexity comparison
4. Best practices applied`;

    return await this.generateResponse(prompt, systemPrompt);
  }
}

module.exports = GroqClient;

