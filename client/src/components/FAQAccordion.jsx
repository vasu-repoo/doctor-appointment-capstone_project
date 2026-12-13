import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'

const questions = [
  {
    question: 'How do I register as a patient?',
    answer: 'Choose Signup, enter your name, email, phone number, and password, then sign in to complete your patient profile.',
  },
  {
    question: 'How can I book an appointment?',
    answer: 'Open Book an Appointment, select the doctor type and a convenient date and time, then submit your request.',
  },
  {
    question: 'Can I upload a medical report?',
    answer: 'Yes. Attach a JPG, PNG, WEBP, or PDF report while booking. Files can be up to 5 MB.',
  },
  {
    question: 'How are my appointments sorted?',
    answer: 'Your appointments are shown newest first. Use the year selector to view a specific year or choose All Years.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="faq-list">
      {questions.map(({ question, answer }, index) => {
        const isOpen = openIndex === index
        const answerId = `faq-answer-${index}`
        return (
          <div className="faq-item" key={question}>
            <button
              className="faq-question"
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              {question}
              <FiChevronDown aria-hidden="true" />
            </button>
            {isOpen && <div className="faq-answer" id={answerId}>{answer}</div>}
          </div>
        )
      })}
    </div>
  )
}
