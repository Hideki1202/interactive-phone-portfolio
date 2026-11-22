import { useState } from 'react';
import { SKILLS, SKILL_CATEGORIES, skillMessages, type Skill } from '../../content/skills';
import { PhotoFill } from '../../components/photos';
import { useAppStore } from '../../state/appStore';
import { useNavigation } from '../../state/navigation';

function Avatar({ skill, size = 46 }: { skill: Skill; size?: number }) {
  return (
    <span
      className="tz-avatar"
      style={{ background: skill.color, width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      <PhotoFill photo={skill.photo} className="avatar-img" fallback={skill.name.charAt(0)} decorative />
    </span>
  );
}

function ChatList() {
  const { state, dispatch } = useAppStore();
  const nav = useNavigation();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const skills = SKILLS.filter(
    (s) =>
      (state.techzapFilter === 'all' || s.category === state.techzapFilter) &&
      s.name.toLowerCase().includes(q),
  );

  return (
    <div className="tz-screen">
      <div className="tz-nav">
        <button type="button" className="tz-back" onClick={nav.goBack}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Home
        </button>
      </div>
      <h1 className="tz-title">Chats</h1>

      <label className="search-field">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder="Search"
          aria-label="Search skills"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <div className="tz-filters" role="tablist" aria-label="Filter by category">
        {SKILL_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={state.techzapFilter === c.id}
            className={`tz-chip${state.techzapFilter === c.id ? ' tz-chip--on' : ''}`}
            onClick={() => dispatch({ type: 'setTechzapFilter', filter: c.id })}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="tz-list">
        {skills.map((skill) => (
          <li key={skill.id}>
            <button type="button" className="tz-row" onClick={() => nav.openSkill(skill.id)}>
              <Avatar skill={skill} />
              <span className="tz-row__text">
                <span className="tz-row__name">{skill.name}</span>
                <span className="tz-row__preview">{skill.summary}</span>
              </span>
              <span className="tz-row__level" aria-label={`Level ${skill.level} of 5`}>
                {skill.level}/5
              </span>
            </button>
          </li>
        ))}
        {skills.length === 0 && <li className="files-empty">No skills in this category</li>}
      </ul>
    </div>
  );
}

function Chat({ skill }: { skill: Skill }) {
  const nav = useNavigation();

  return (
    <div className="tz-screen tz-chat">
      <div className="tz-chat__bar">
        <button type="button" className="tz-back" onClick={nav.goBack} aria-label="Back to chats">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
        </button>
        <Avatar skill={skill} size={36} />
        <span className="tz-chat__name">{skill.name}</span>
      </div>
      <div className="tz-chat__body">
        {skillMessages(skill).map((text) => (
          <p key={text} className="tz-bubble">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

/** App TechZap: skills como contatos, com filtro por categoria e conversa objetiva. */
export function TechZapApp() {
  const { state } = useAppStore();
  const skill = SKILLS.find((s) => s.id === state.techzapSkill);

  return <div className="app-full techzap-app">{skill ? <Chat skill={skill} /> : <ChatList />}</div>;
}
