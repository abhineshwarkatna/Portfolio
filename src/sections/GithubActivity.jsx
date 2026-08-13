import React, { useState, useEffect, useRef } from 'react';
import { Star, GitFork, ExternalLink, Calendar, Milestone, Terminal } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import { portfolioConfig } from '../data/portfolioData';
import './GithubActivity.css';

export default function GithubActivity() {
  const { username, profileLink, pinnedRepos } = portfolioConfig.githubActivity;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Generate a mock contributions map array
  // 24 columns (weeks) x 7 rows (days)
  const generateMockContributions = () => {
    const matrix = [];
    const seed = [0, 1, 0, 2, 0, 1, 3, 2, 1, 0, 0, 2, 1, 3, 0, 1, 2, 0, 3, 2, 1, 0, 1, 2, 0];
    let seedIdx = 0;

    for (let c = 0; c < 24; c++) {
      const week = [];
      for (let r = 0; r < 7; r++) {
        // Create an organic distribution
        const level = seed[(seedIdx + c * r) % seed.length];
        const commits = level === 0 ? 0 : level === 1 ? Math.floor(Math.random() * 3) + 1 : level === 2 ? Math.floor(Math.random() * 4) + 4 : Math.floor(Math.random() * 5) + 8;
        
        week.push({
          level,
          commits,
          day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][r],
          weekNum: c
        });
        seedIdx++;
      }
      matrix.push(week);
    }
    return matrix;
  };

  const contributionMatrix = generateMockContributions();

  return (
    <section id="github" className={`github-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          GitHub <span className="gradient-text">Activity</span>
        </h2>
        <p>A look into my open-source code repositories and building schedules</p>
      </div>

      <div className="github-layout-grid">
        {/* Pinned Repositories List */}
        <div className="github-repos-pane">
          <h3 className="pane-title">
            <Terminal size={18} className="pane-icon" />
            <span>Pinned Repositories</span>
          </h3>

          <div className="pinned-repos-grid">
            {pinnedRepos.map((repo) => (
              <div key={repo.name} className="repo-card glass-card">
                <div className="repo-header">
                  <h4 className="repo-name">{repo.name}</h4>
                  <a href={profileLink} target="_blank" rel="noreferrer" className="repo-link-icon" title="View Repo">
                    <ExternalLink size={14} />
                  </a>
                </div>
                <p className="repo-desc">{repo.desc}</p>
                <div className="repo-footer">
                  <span className="repo-lang">
                    <span className={`lang-dot ${repo.lang.toLowerCase()}`}></span>
                    <span>{repo.lang}</span>
                  </span>
                  <div className="repo-stats">
                    <span className="repo-stat-item"><Star size={12} /> {repo.stars}</span>
                    <span className="repo-stat-item"><GitFork size={12} /> {repo.forks}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Heatmap Section */}
        <div className="github-heatmap-pane glass-card">
          <div className="heatmap-header">
            <div className="profile-badge">
              <Github size={20} />
              <div>
                <h4>@{username}</h4>
                <a href={profileLink} target="_blank" rel="noreferrer">View profile <ExternalLink size={10} /></a>
              </div>
            </div>
            
            <div className="streak-stats">
              <div className="streak-item">
                <span className="s-label">Total Contributions</span>
                <span className="s-value">340+</span>
              </div>
              <div className="streak-item">
                <span className="s-label">Longest Streak</span>
                <span className="s-value">22 Days</span>
              </div>
            </div>
          </div>

          <h4 className="heatmap-title">Contribution Grid (Mock Visualization)</h4>
          
          {/* Heatmap grid */}
          <div className="heatmap-grid-scroll-wrap">
            <div className="heatmap-grid-container">
              {/* Day Labels */}
              <div className="day-labels">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* Grid Column weeks */}
              <div className="weeks-grid">
                {contributionMatrix.map((week, wIdx) => (
                  <div key={wIdx} className="week-col">
                    {week.map((cell, cIdx) => (
                      <div
                        key={cIdx}
                        className={`heatmap-cell level-${cell.level}`}
                        onMouseEnter={() => setHoveredDay(cell)}
                        onMouseLeave={() => setHoveredDay(null)}
                      ></div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Legend and Tooltip */}
          <div className="heatmap-legend-row">
            <div className="heatmap-tooltip-panel">
              {hoveredDay ? (
                <span>{hoveredDay.commits} commits on {hoveredDay.day} (Week {hoveredDay.weekNum + 1})</span>
              ) : (
                <span>Hover cells to view contribution details</span>
              )}
            </div>
            
            <div className="legend-levels">
              <span>Less</span>
              <span className="legend-cell level-0"></span>
              <span className="legend-cell level-1"></span>
              <span className="legend-cell level-2"></span>
              <span className="legend-cell level-3"></span>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
