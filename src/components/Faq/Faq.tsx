import React from 'react';
import { content, mailtoHref } from '../../content';
import './Faq.scss';

const Faq: React.FC = () => (
  <section className="Faq" id="faq" aria-labelledby="faq-title">
    <div className="SectionSplit container">
      <h2 id="faq-title">Frequently asked questions</h2>
      {content.faq.length > 0 ? (
        <ul className="Rows">
          {content.faq.map(({ question, answer }) => (
            <li key={question} className="Rows-item Faq-item">
              <h3>{question}</h3>
              {Array.isArray(answer) ? (
                <ul className="Faq-points">
                  {answer.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{answer}</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="lead">
          Answers are on the way.
          {mailtoHref && (
            <>
              {' '}
              Until then, send your question to{' '}
              <a className="Link" href={mailtoHref}>
                {content.contactEmail}
              </a>
              .
            </>
          )}
        </p>
      )}
    </div>
  </section>
);

export default Faq;
