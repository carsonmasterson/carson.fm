// ===== Pulse — Application Logic =====

(function() {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];
  const el = document.getElementById.bind(document);

  // Set today's date
  el('pageDate').textContent = PULSE.dateStr;

  // ===== Router =====
  const views = {
    dashboard: { title: 'Dashboard', render: renderDashboard },
    intelligence: { title: 'Intelligence Feed', render: renderIntelligence },
    assets: { title: 'Sales Assets', render: renderAssets },
    accounts: { title: 'Accounts', render: renderAccounts },
    feedback: { title: 'Feedback Loop', render: renderFeedback },
    pipeline: { title: 'Content Pipeline', render: renderPipeline }
  };

  function navigate(view) {
    const v = views[view];
    if (!v) return;
    el('pageTitle').textContent = v.title;
    $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
    v.render();
  }

  // Nav click handlers
  $$('.nav-item').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      navigate(a.dataset.view);
      history.pushState(null, '', '#' + a.dataset.view);
    });
  });

  // Hash routing
  window.addEventListener('hashchange', () => {
    navigate(location.hash.slice(1) || 'dashboard');
  });

  // ===== Dashboard =====
  function renderDashboard() {
    const c = el('content');
    c.innerHTML = `
      <!-- Greeting / Briefing -->
      <div class="card" style="margin-bottom:20px">
        <div class="card-body">
          <div class="briefing-greeting">Good morning, Carson.</div>
          <div class="briefing-subtext">Here's your briefing for ${PULSE.dateStr}. 3 assets were updated overnight, and you have 3 meetings today.</div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-4" style="margin-bottom:20px">
        <div class="stat-card">
          <div class="stat-label">Assets Updated</div>
          <div class="stat-value">${PULSE.stats.assetsUpdated}<span style="font-size:14px;color:var(--muted)">/${PULSE.stats.totalAssets}</span></div>
          <div class="stat-change up">Overnight batch complete</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Meetings Today</div>
          <div class="stat-value">${PULSE.stats.meetingsToday}</div>
          <div class="stat-change">LinkedIn, Goldman, Pfizer</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Intelligence Items</div>
          <div class="stat-value">${PULSE.stats.intelligenceItems}</div>
          <div class="stat-change up">5 news + 4 influencer</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Patterns Detected</div>
          <div class="stat-value">${PULSE.stats.activePatternsDetected}</div>
          <div class="stat-change down">1 high severity</div>
        </div>
      </div>

      <div class="grid grid-2-1">
        <!-- Left column -->
        <div>
          <!-- Today's Meetings -->
          <div class="briefing-section">
            <div class="briefing-section-title">Today's Meetings</div>
            ${PULSE.meetings.map(m => `
              <div class="meeting-card">
                <div class="meeting-time">
                  <div class="meeting-hour">${m.time}</div>
                  <div class="meeting-period">${m.period}</div>
                </div>
                <div class="meeting-info">
                  <div class="meeting-title">${m.title}</div>
                  <div class="meeting-account">${m.account}</div>
                  <div class="meeting-prep">${m.prep}</div>
                  <div class="meeting-tags">
                    ${m.tags.map(t => `<span class="badge badge-accent">${t}</span>`).join('')}
                  </div>
                  <details style="margin-top:8px">
                    <summary style="font-size:12px;color:var(--accent);cursor:pointer;font-weight:500">Suggested Questions (${m.questions.length})</summary>
                    <ul style="margin:8px 0 0;padding-left:18px;font-size:12.5px;color:var(--muted);line-height:1.7">
                      ${m.questions.map(q => `<li>${q}</li>`).join('')}
                    </ul>
                  </details>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right column -->
        <div>
          <!-- Narrative Changes -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Overnight Narrative Changes</h3>
              <span class="badge badge-accent">${PULSE.narrativeChanges.length} updates</span>
            </div>
            <div class="card-body">
              ${PULSE.narrativeChanges.map(ch => `
                <div class="change-item">
                  <div class="change-dot ${ch.type}"></div>
                  <div>
                    <div class="change-text">${ch.text}</div>
                    <div class="change-source">${ch.source}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ===== Intelligence =====
  function renderIntelligence() {
    const c = el('content');
    c.innerHTML = `
      <div class="tabs">
        <div class="tab active" data-tab="news">News & Regulation</div>
        <div class="tab" data-tab="influencers">Influencers</div>
      </div>

      <div id="intelContent"></div>
    `;

    function showTab(tab) {
      $$('.tab', c).forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
      const ic = el('intelContent');
      if (tab === 'news') {
        ic.innerHTML = `
          <div class="card">
            <div class="card-body no-pad">
              ${PULSE.intelligence.news.map(n => `
                <div class="intel-card">
                  <div class="intel-source">
                    <span class="badge badge-muted">${n.category}</span>
                    <span class="intel-source-name">${n.source}</span>
                    <span class="intel-time">${n.time}</span>
                  </div>
                  <div class="intel-headline">${n.headline}</div>
                  <div class="intel-summary">${n.summary}</div>
                  <div class="intel-impact">
                    <strong>Pulse Action:&nbsp;</strong>${n.impact}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        ic.innerHTML = `
          <div class="card">
            <div class="card-body no-pad">
              ${PULSE.intelligence.influencers.map(inf => `
                <div class="intel-card">
                  <div class="intel-source">
                    <span class="badge badge-accent">${inf.platform}</span>
                    <span class="intel-source-name">${inf.name}</span>
                    <span class="intel-time">${inf.time}</span>
                  </div>
                  <div class="intel-headline">${inf.topic}</div>
                  <div class="intel-impact">
                    <strong>Relevance:&nbsp;</strong>${inf.relevance}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
    }

    $$('.tab', c).forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));
    showTab('news');
  }

  // ===== Sales Assets =====
  function renderAssets() {
    const c = el('content');
    c.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <div style="font-size:13px;color:var(--muted)">${PULSE.assets.length} assets managed &middot; ${PULSE.assets.filter(a=>a.changesCount>0).length} updated today</div>
      </div>

      <div class="grid grid-3" id="assetGrid">
        ${PULSE.assets.map(a => `
          <div class="asset-card" data-asset="${a.id}" style="cursor:pointer">
            <div class="asset-preview" style="background:${a.gradient}">
              ${a.slides ? `<span style="font-size:14px;font-weight:500">${a.slides} slides</span>` : '<span style="font-size:14px;font-weight:500">Tool</span>'}
              <span class="version-badge">${a.version}</span>
            </div>
            <div class="asset-detail">
              <div class="asset-name">${a.name}</div>
              <div class="asset-type">${a.type}</div>
              <div class="asset-meta">
                <span class="asset-updated">Updated: ${a.lastUpdated}</span>
                ${a.changesCount > 0 ? `<span class="asset-changes">${a.changesCount} change${a.changesCount > 1 ? 's' : ''} today</span>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div id="assetDetail" style="margin-top:24px"></div>
    `;

    // Click to show version history
    $$('.asset-card', c).forEach(card => {
      card.addEventListener('click', () => {
        const asset = PULSE.assets.find(a => a.id === card.dataset.asset);
        if (!asset) return;
        el('assetDetail').innerHTML = `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">${asset.name} — Version History</h3>
              <span class="badge badge-accent">${asset.version}</span>
            </div>
            <div class="card-body">
              <div class="version-timeline">
                ${asset.history.map(h => `
                  <div class="version-entry">
                    <div class="version-marker"></div>
                    <div class="version-info">
                      <div class="version-label">${h.version} ${h.auto ? '<span class="badge badge-success" style="margin-left:6px">Auto</span>' : '<span class="badge badge-muted" style="margin-left:6px">Manual</span>'}</div>
                      <div class="version-desc">${h.desc}</div>
                      <div class="version-date">${h.date}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
        el('assetDetail').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // ===== Accounts =====
  function renderAccounts() {
    const c = el('content');
    c.innerHTML = `
      <div class="grid grid-3" id="accountGrid" style="margin-bottom:24px">
        ${PULSE.accounts.map(a => `
          <div class="account-card" data-account="${a.id}">
            <div class="account-header">
              <div class="account-logo">${a.logo}</div>
              <div>
                <div class="account-name">${a.name}</div>
                <div class="account-industry">${a.industry}</div>
              </div>
            </div>
            <div style="display:flex;gap:6px;margin-bottom:12px">
              <span class="badge ${a.stage === 'Negotiation' ? 'badge-success' : a.stage === 'Evaluation' ? 'badge-warning' : a.stage === 'Discovery' ? 'badge-accent' : a.stage === 'Expansion' ? 'badge-success' : 'badge-muted'}">${a.stage}</span>
              <span class="badge ${a.health === 'strong' ? 'badge-success' : 'badge-warning'}">${a.health === 'strong' ? 'Healthy' : 'Neutral'}</span>
            </div>
            <div class="account-stats">
              <div>
                <div class="account-stat-label">Deal Size</div>
                <div class="account-stat-value">${a.dealSize}</div>
              </div>
              <div>
                <div class="account-stat-label">Next Meeting</div>
                <div class="account-stat-value" style="font-size:12px">${a.nextMeeting}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div id="accountDetail"></div>
    `;

    $$('.account-card', c).forEach(card => {
      card.addEventListener('click', () => {
        const acct = PULSE.accounts.find(a => a.id === card.dataset.account);
        if (!acct) return;
        el('accountDetail').innerHTML = `
          <div class="grid grid-2" style="margin-bottom:20px">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">${acct.name} — Account Notes</h3>
              </div>
              <div class="card-body">
                <p style="margin:0 0 12px;font-size:13px;line-height:1.6">${acct.notes}</p>
                <div class="briefing-section-title" style="margin-top:16px">Architecture</div>
                <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.6">${acct.architecture}</p>
              </div>
            </div>
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Recent Activity</h3>
              </div>
              <div class="card-body">
                ${acct.recentActivity.map(act => `
                  <div style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px;color:var(--muted)">${act}</div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
        el('accountDetail').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // ===== Feedback =====
  function renderFeedback() {
    const c = el('content');
    c.innerHTML = `
      <div class="tabs">
        <div class="tab active" data-tab="patterns">Detected Patterns</div>
        <div class="tab" data-tab="entries">Recent Entries</div>
        <div class="tab" data-tab="sellers">Seller Nodes</div>
      </div>
      <div id="feedbackContent"></div>
    `;

    function showTab(tab) {
      $$('.tab', c).forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
      const fc = el('feedbackContent');

      if (tab === 'patterns') {
        fc.innerHTML = `
          <div style="margin-bottom:16px;font-size:13px;color:var(--muted)">
            Aggregated from ${PULSE.stats.sellerNodes} seller nodes across ${PULSE.stats.totalPresentations} presentations this week.
          </div>
          <div class="card">
            <div class="card-body no-pad">
              ${PULSE.feedback.patterns.map(p => `
                <div class="feedback-pattern">
                  <div class="pattern-severity" style="background:${p.severity === 'high' ? 'var(--danger-light)' : p.severity === 'positive' ? 'var(--success-light)' : 'var(--warning-light)'}; color:${p.severity === 'high' ? 'var(--danger)' : p.severity === 'positive' ? 'var(--success)' : 'var(--warning)'}">
                    ${p.severity === 'high' ? '!' : p.severity === 'positive' ? '+' : '~'}
                  </div>
                  <div class="pattern-info">
                    <div class="pattern-title">${p.title}</div>
                    <div class="pattern-desc">${p.description}</div>
                    <div class="pattern-reporters">
                      ${p.reporters.map(r => `<span class="reporter-chip">${r.seller} (${r.region}) — ${r.detail}</span>`).join('')}
                    </div>
                    <div class="pattern-meta">
                      <span>${p.occurrences} of ${p.totalPresentations} presentations</span>
                      <span>Asset: ${p.asset}</span>
                      <span>${p.slide}</span>
                    </div>
                    <div style="margin-top:8px">
                      <span class="badge ${p.status === 'flagged' ? 'badge-danger' : p.status === 'positive' ? 'badge-success' : 'badge-warning'}">${p.status === 'flagged' ? 'Flagged to Product' : p.status === 'positive' ? 'Positive Signal' : 'In Review'}</span>
                      <span style="font-size:11px;color:var(--muted);margin-left:8px">${p.action}</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (tab === 'entries') {
        fc.innerHTML = `
          <div class="card">
            <div class="card-body no-pad">
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Seller</th>
                      <th>Account</th>
                      <th>Date</th>
                      <th>Asset</th>
                      <th>Reaction</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${PULSE.feedback.recentEntries.map(e => `
                      <tr>
                        <td style="font-weight:600">${e.seller}</td>
                        <td>${e.account}</td>
                        <td style="color:var(--muted)">${e.date}</td>
                        <td>${e.asset}</td>
                        <td>
                          <span class="badge ${e.reaction === 'positive' ? 'badge-success' : 'badge-warning'}">${e.reaction}</span>
                        </td>
                        <td style="max-width:300px">
                          <div style="font-size:12px;line-height:1.45">${e.notes}</div>
                          <div style="font-size:11px;color:var(--accent);margin-top:4px">${e.followUp}</div>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      } else {
        fc.innerHTML = `
          <div style="margin-bottom:16px;font-size:13px;color:var(--muted)">
            Each seller acts as a node, feeding observations back into the collective intelligence.
          </div>
          <div class="grid grid-3">
            ${PULSE.feedback.sellers.map(s => `
              <div class="stat-card">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                  <div class="user-avatar" style="background:var(--accent-light);color:var(--accent);width:36px;height:36px;font-size:12px">${s.name.split(' ').map(n=>n[0]).join('')}</div>
                  <div>
                    <div style="font-weight:600;font-size:13px">${s.name}</div>
                    <div style="font-size:11px;color:var(--muted)">${s.region}</div>
                  </div>
                </div>
                <div class="stat-label">Presentations This Week</div>
                <div class="stat-value">${s.presentations}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
    }

    $$('.tab', c).forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));
    showTab('patterns');
  }

  // ===== Content Pipeline =====
  function renderPipeline() {
    const c = el('content');
    c.innerHTML = `
      <div style="margin-bottom:20px;font-size:13px;color:var(--muted)">
        Content lifecycle: flagged issues flow from seller feedback to product teams, then back into updated assets via nightly batch.
      </div>
      <div class="grid grid-3">
        <!-- Flagged -->
        <div class="pipeline-col">
          <div class="pipeline-col-header">
            <span class="pipeline-col-title" style="color:var(--danger)">Flagged</span>
            <span class="pipeline-count">${PULSE.pipeline.flagged.length}</span>
          </div>
          ${PULSE.pipeline.flagged.map(f => `
            <div class="pipeline-item">
              <div class="pipeline-item-title">${f.title}</div>
              <div class="pipeline-item-desc">${f.desc}</div>
              <div class="pipeline-item-meta">
                <span class="badge ${f.priority === 'high' ? 'badge-danger' : 'badge-warning'}">${f.priority}</span>
                <span style="font-size:11px;color:var(--muted)">${f.date}</span>
              </div>
              <div style="font-size:11px;color:var(--muted);margin-top:6px">${f.asset}</div>
              <div style="font-size:11px;color:var(--muted);margin-top:2px">By: ${f.flaggedBy}</div>
            </div>
          `).join('')}
        </div>

        <!-- In Progress -->
        <div class="pipeline-col">
          <div class="pipeline-col-header">
            <span class="pipeline-col-title" style="color:var(--warning)">In Progress</span>
            <span class="pipeline-count">${PULSE.pipeline.inProgress.length}</span>
          </div>
          ${PULSE.pipeline.inProgress.map(ip => `
            <div class="pipeline-item">
              <div class="pipeline-item-title">${ip.title}</div>
              <div class="pipeline-item-desc">${ip.desc}</div>
              <div style="margin-top:8px">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:4px">
                  <span>${ip.owner}</span>
                  <span>${ip.progress}%</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${ip.progress}%;background:var(--warning)"></div>
                </div>
              </div>
              <div style="font-size:11px;color:var(--muted);margin-top:6px">ETA: ${ip.eta}</div>
            </div>
          `).join('')}
        </div>

        <!-- Completed -->
        <div class="pipeline-col">
          <div class="pipeline-col-header">
            <span class="pipeline-col-title" style="color:var(--success)">Completed</span>
            <span class="pipeline-count">${PULSE.pipeline.completed.length}</span>
          </div>
          ${PULSE.pipeline.completed.map(comp => `
            <div class="pipeline-item">
              <div class="pipeline-item-title">${comp.title}</div>
              <div class="pipeline-item-desc">${comp.desc}</div>
              <div class="pipeline-item-meta">
                <span class="badge badge-success">Done</span>
                <span style="font-size:11px;color:var(--muted)">${comp.date}</span>
              </div>
              <div style="font-size:11px;color:var(--muted);margin-top:6px">${comp.asset}</div>
              <div style="font-size:11px;color:var(--muted);margin-top:2px">By: ${comp.completedBy}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ===== Init =====
  navigate(location.hash.slice(1) || 'dashboard');

})();
