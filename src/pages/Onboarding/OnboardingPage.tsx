import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingPage.css';

type UsageType = 'Just me' | 'With a team' | 'For school';

const categories = [
  { name: 'Work', icon: '▣' },
  { name: 'Personal', icon: '♙' },
  { name: 'Study', icon: '▤' },
  { name: 'Health', icon: '⚑' },
  { name: 'Finance', icon: '▥' },
  { name: 'Creative', icon: '☆' },
];

const projectIdeas = [
  'Personal goals',
  'Work launch',
  'Home',
  'Study plan',
];

function OnboardingPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  // Step 1
  const [firstName, setFirstName] = useState('Rasha');
  const [lastName, setLastName] = useState('Aldurzi');
  const [usageType, setUsageType] = useState<UsageType>('Just me');

  // Step 2
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Work',
    'Personal',
    'Creative',
  ]);

  // Step 3
  const [projectName, setProjectName] = useState('Redesign Mobile App');
  const [addSampleTasks, setAddSampleTasks] = useState(true);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep((current) => current + 1);
    } else {
      const onboardingData = {
        firstName,
        lastName,
        usageType,
        selectedCategories,
        projectName,
        addSampleTasks,
      };

      console.log('Onboarding data:', onboardingData);

      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((current) => current - 1);
    }
  };

  const handleSkip = () => {
    if (step < 3) {
      setStep((current) => current + 1);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <main className="ob">
      <header className="ob-top">
        <div className="ob-logo">TodoList</div>

        <button className="ob-skip" onClick={handleSkip}>
          Skip for now
        </button>
      </header>

      <section className="oc2">

        {/* Progress */}
        <div>
          <div className="stp">
            {[1, 2, 3].map((number) => (
              <i
                key={number}
                className={number <= step ? 'f' : ''}
              />
            ))}
          </div>

          <div className="ob-step-label">
            Step {step} of 3
          </div>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <>
            <div>
              <h2>Welcome. Let’s set up your space</h2>

              <p>
                Tell us a little about you. You can change this later in Settings.
              </p>
            </div>

            <div className="ob-name-fields">
              <div className="ob-field">
                <label>First name</label>

                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="ob-field">
                <label>Last name</label>

                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="ob-section-label">
                How will you use TodoList?
              </label>

              <div className="tl ob-usage-grid">
                {([
                  ['Just me', '♙'],
                  ['With a team', '♧'],
                  ['For school', '▤'],
                ] as [UsageType, string][]).map(([name, icon]) => (
                  <button
                    key={name}
                    className={usageType === name ? 'on' : ''}
                    onClick={() => setUsageType(name)}
                  >
                    {usageType === name && (
                      <span className="ck">✓</span>
                    )}
                    <span className="sq">{icon}</span>

                    {name}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <div>
              <h2>What will you organize?</h2>

              <p>
                Pick a few areas. You can change these anytime in Settings.
              </p>
            </div>

            <div className="tl">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={
                    selectedCategories.includes(category.name) ? 'on' : ''
                  }
                  onClick={() => handleCategoryToggle(category.name)}
                >
                  {selectedCategories.includes(category.name) && (
                    <span className="ck">✓</span>
                  )}

                  <span className="sq">{category.icon}</span>

                  {category.name}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <div>
              <h2>Create your first project</h2>

              <p>
                A project holds related tasks, notes, and deadlines.
                You can add more any time.
              </p>
            </div>

            <div className="ob-field">
              <label>Project name</label>

              <input
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>

            <div>
              <div className="ob-idea-label">
                Or start from an idea
              </div>

              <div className="wr">
                {projectIdeas.map((idea) => (
                  <button
                    key={idea}
                    className={`ch2 ${projectName === idea ? 'selected' : ''}`}
                    onClick={() => setProjectName(idea)}
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            <label className="ob-sample-tasks">
              <input
                type="checkbox"
                checked={addSampleTasks}
                onChange={(e) => setAddSampleTasks(e.target.checked)}
              />

              Add three sample tasks to get started
            </label>
          </>
        )}

        {/* Navigation */}
        <div className="ob-actions">
          {step > 1 ? (
            <button className="ob-back" onClick={handleBack}>
              Back
            </button>
          ) : (
            <span />
          )}

          <button className="ob-continue" onClick={handleNext}>
            {step === 3 ? 'Finish setup' : 'Continue'}
          </button>
        </div>
      </section>
    </main>
  );
}

export default OnboardingPage;