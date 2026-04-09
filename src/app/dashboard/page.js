import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './dashboard.module.css';

export const metadata = { title: 'Dashboard — DesignAI' };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect('/');

  const userId = session.user.id;

  // Fetch profile
  const { data: user } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  // Fetch projects with designs
  const { data: projects } = await supabaseAdmin
    .from('projects')
    .select('*, designs(*)')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })
    .limit(10);

  // Fetch activities
  const { data: activities } = await supabaseAdmin
    .from('activities')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20);

  const projectList = projects || [];
  const activityList = activities || [];
  const totalDesigns = projectList.reduce((sum, p) => sum + (p.designs?.length || 0), 0);

  return (
    <main className={styles.dashboard}>
      <div className={styles.dashboardInner}>
        {/* Header */}
        <div className={styles.dashHeader}>
          <div>
            <h1 className={styles.dashTitle}>Dashboard</h1>
            <p className={styles.dashSubtitle}>Welcome back, {user?.name || session.user.name}</p>
          </div>
          <Link href="/editor">
            <Button variant="primary" id="new-project-btn">+ New Project</Button>
          </Link>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          <Card className={styles.statCard}>
            <div className={styles.statValue}>{projectList.length}</div>
            <div className={styles.statLabel}>Projects</div>
          </Card>
          <Card className={styles.statCard}>
            <div className={styles.statValue}>{totalDesigns}</div>
            <div className={styles.statLabel}>Designs</div>
          </Card>
          <Card className={styles.statCard}>
            <div className={styles.statValue}>{user?.designs_used || 0}</div>
            <div className={styles.statLabel}>AI Generations</div>
          </Card>
          <Card className={styles.statCard}>
            <div className={styles.statValue} style={{ color: 'var(--primary-light)' }}>{user?.plan || 'FREE'}</div>
            <div className={styles.statLabel}>Plan</div>
          </Card>
        </div>

        {/* Projects */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Projects</h2>
          {projectList.length > 0 ? (
            <div className={styles.projectsGrid}>
              {projectList.map((project) => (
                <Link key={project.id} href="/design" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Card hover className={styles.projectCard}>
                    <div className={styles.projectThumb}>
                      {project.designs?.[0]?.image_url ? (
                        <img src={project.designs[0].image_url} alt={project.name} />
                      ) : (
                        <div className={styles.projectPlaceholder}>📐</div>
                      )}
                    </div>
                    <div className={styles.projectInfo}>
                      <h3 className={styles.projectName}>{project.name}</h3>
                      <p className={styles.projectMeta}>
                        {project.designs?.length || 0} design{(project.designs?.length || 0) !== 1 ? 's' : ''} · {new Date(project.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className={styles.emptyCard}>
              <p>No projects yet. Start by uploading a floor plan.</p>
              <Link href="/editor"><Button variant="primary" size="sm">Create Project</Button></Link>
            </Card>
          )}
        </section>

        {/* Activity */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Activity</h2>
          {activityList.length > 0 ? (
            <div className={styles.activityList}>
              {activityList.map((act) => (
                <div key={act.id} className={styles.activityItem}>
                  <span className={styles.activityIcon}>
                    {act.action === 'generate' ? '🎨' : act.action === 'analyze' ? '🔍' : act.action === 'export' ? '📦' : '📋'}
                  </span>
                  <span className={styles.activityText}>
                    {act.action === 'generate' ? 'Generated a design' : act.action === 'analyze' ? 'Analyzed floor plan' : act.action === 'export' ? 'Exported 3D model' : act.action}
                  </span>
                  <span className={styles.activityTime}>{new Date(act.created_at).toLocaleString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No activity yet.</p>
          )}
        </section>
      </div>
    </main>
  );
}
