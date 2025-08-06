
# Smart Cleaning Assistant - VoiceWorkflow AI Agent

## Overview

This project is an AI-powered voice assistant designed for a professional cleaning services company. Built using VoiceWorkflow and integrated with advanced tools and APIs, the assistant provides real-time interaction with customers for two primary use cases:

- Answering general questions about the business and services.
- Providing instant quotes based on property type and size.

The assistant is embedded into a responsive HTML-based website interface and is also accessible via voice call through Twilio integration.

## Features

### 1. Conversational AI Agent

- Starts with a friendly greeting: *"Hi, how can I help you?"*
- Classifies user input into three intents:
  - **ask_a_question**: Routed to the integrated knowledge base for accurate answers.
  - **get_a_quote**: Initiates the real-time quote generation flow.
  - **other**: Handles miscellaneous or unsupported queries.

### 2. Real-Time Quote Generation

- Users are asked:
  - Property Type: *House* or *Apartment*
  - Property Size: Square footage
- Based on user input, the agent connects with a pre-built **Relevance AI tool** that generates a personalized estimate.
- Returns multiple pricing plans based on input.
- Finally, collects user's name and contact number and notifies that the team will follow up shortly.

### 3. Web & Call Integration

- Fully embedded in an HTML-based frontend, appearing like a standalone web application.
- Integrated with **Twilio** to support direct phone call interaction with the same conversational flow.

## Tech Stack

- VoiceWorkflow (Agent Logic & Flow)
- Relevance AI (Custom Tool for Quote Estimation)
- Twilio (Voice Call Support)
- HTML/CSS Template (Website UI)
- Hosted Knowledge Base (For question answering)

## Usage Instructions

- Chat with the bot directly via the embedded website widget.
- Call the provided Twilio number to interact via voice.
- For quote: Provide property type and square footage when prompted.

## Demo

###  Video Walkthrough

A detailed video demo of the agent workflow is available https://drive.google.com/file/d/16vlaW4_m5RpOaQkxmStdFut3I2I4Mg11/view?usp=drive_link

### 📄 Downloadable VoiceWorkflow Agent File is also provided with diagram and 
link to just try agents - https://creator.voiceflow.com/prototype/688b1f01c4336541b330fd1e\




© 2025 English Corner | Built using VoiceWorkflow, Relevance AI, and Twilio
