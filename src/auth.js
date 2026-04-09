import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { supabaseAdmin } from '@/lib/supabase';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  session: { strategy: 'jwt' },
  pages: { signIn: '/' },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!user.email) return false;

      // Upsert user profile in Supabase
      const { error } = await supabaseAdmin
        .from('profiles')
        .upsert({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }, { onConflict: 'email' });

      if (error) console.error('[auth] Profile upsert error:', error.message);
      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        // First sign-in: fetch or set profile data
        const { data: profile } = await supabaseAdmin
          .from('profiles')
          .select('id, plan, designs_used')
          .eq('email', user.email)
          .single();

        if (profile) {
          token.userId = profile.id;
          token.plan = profile.plan;
          token.designsUsed = profile.designs_used;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId;
        session.user.plan = token.plan || 'FREE';
        session.user.designsUsed = token.designsUsed || 0;
      }
      return session;
    },
  },
});
