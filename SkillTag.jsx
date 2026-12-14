function SkillTag({ skill, onRemove }) {
  return (
    <div className="skill-tag">
      <span>{skill}</span>

      <button onClick={() => onRemove(skill)}>
        ×
      </button>
    </div>
  );
}

export default SkillTag;