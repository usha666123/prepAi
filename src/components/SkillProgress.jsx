const skills = [
  { name: "DSA", value: 70 },
  { name: "System Design", value: 55 },
  { name: "HR", value: 85 },
];

const SkillProgress = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
      <h3 className="text-xl font-semibold mb-4">
        Skill Progress
      </h3>

      {skills.map((skill, index) => (
        <div key={index} className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>{skill.name}</span>
            <span>{skill.value}%</span>
          </div>
          <div className="w-full bg-gray-700 h-2 rounded">
            <div
              className="bg-blue-500 h-2 rounded"
              style={{ width: `${skill.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillProgress;
