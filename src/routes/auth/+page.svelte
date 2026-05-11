<script lang="ts">
	import { enhance } from '$app/forms';

	let activeTab: 'signin' | 'signup' = $state('signin');
	let email = $state('');
	let password = $state('');
	let callsign = $state('');
	let confirmPassword = $state('');
	let termsAccepted = $state(false);
	let errorMsg = $state('');

	interface Props {
		data: { redirectParam: string | null };
		form?: any;
	}
	let { data, form }: Props = $props();

	$effect(() => {
		if (form?.error) errorMsg = form.error;
	});

	let passwordStrength = $derived.by(() => {
		const val = password;
		let score = 0;
		if (val.length >= 8) score++;
		if (/[A-Z]/.test(val)) score++;
		if (/[0-9]/.test(val)) score++;
		if (/[^A-Za-z0-9]/.test(val)) score++;
		return score;
	});

	function switchTab(tab: 'signin' | 'signup') {
		activeTab = tab;
		errorMsg = '';
	}
</script>

<div class="auth-card">
	<div class="auth-card-inner">
		<!-- Tab switcher -->
		<div class="auth-tabs">
			<button
				class="auth-tab"
				class:auth-tab-on={activeTab === 'signin'}
				onclick={() => switchTab('signin')}
			>
				SIGN IN
			</button>
			<button
				class="auth-tab"
				class:auth-tab-on={activeTab === 'signup'}
				onclick={() => switchTab('signup')}
			>
				CREATE ACCOUNT
			</button>
		</div>

		{#if activeTab === 'signin'}
			<!-- SIGN IN FORM -->
			<form method="POST" action="?/signin" use:enhance>
			<input type="hidden" name="redirect" value={data.redirectParam ?? ''} />
			<div class="auth-headline">WELCOME BACK,<br />COMMANDER</div>
			<div class="auth-subline">AUTHENTICATE TO ACCESS THE COMMAND NETWORK</div>

			<div class="auth-field">
				<label class="auth-label" for="signin-callsign">EMAIL</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">◈</span>
					<input
						id="signin-callsign"
						class="auth-input"
						type="email"
						name="email"
						placeholder="fleet@navy.io"
						bind:value={email}
					/>
				</div>
			</div>

			<div class="auth-field">
				<label class="auth-label" for="signin-password">PASSWORD</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">🔒</span>
					<input
						id="signin-password"
						class="auth-input"
						type="password"
						name="password"
						placeholder="••••••••••••"
						bind:value={password}
					/>
				</div>
			</div>

			<button class="auth-forgot" type="button">FORGOT PASSWORD?</button>

			{#if errorMsg}
			<div class="auth-error">{errorMsg}</div>
		{/if}
		<button class="auth-submit" type="submit">⊳ ACCESS COMMAND BRIDGE</button>

			<div class="auth-divider">
				<span class="auth-divider-txt">OR CONTINUE AS</span>
			</div>
			<button class="auth-guest-btn" type="button">GUEST COMMANDER · LIMITED ACCESS</button>
			</form>
		{:else}
			<!-- SIGN UP FORM -->
			<form method="POST" action="?/signup" use:enhance>
			<input type="hidden" name="redirect" value={data.redirectParam ?? ''} />
			<div class="auth-headline">JOIN THE<br />FLEET</div>
			<div class="auth-subline">REGISTER YOUR COMMAND IDENTITY</div>

			<div class="auth-field">
				<label class="auth-label" for="signup-callsign">CALLSIGN</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">◈</span>
					<input
						id="signup-callsign"
						class="auth-input"
						type="text"
						placeholder="e.g. ADM_Alpha"
						name="callsign"
						bind:value={callsign}
					/>
				</div>
			</div>

			<div class="auth-field">
				<label class="auth-label" for="signup-email">EMAIL</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">✉</span>
					<input
						id="signup-email"
						class="auth-input"
						type="email"
						placeholder="fleet@navy.io"
						name="email"
						bind:value={email}
					/>
				</div>
			</div>

			<div class="auth-field">
				<label class="auth-label" for="signup-password">PASSWORD</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">🔒</span>
					<input
						id="signup-password"
						class="auth-input"
						type="password"
						name="password"
						placeholder="••••••••••••"
						bind:value={password}
					/>
				</div>
				<div class="auth-strength">
					<div
						class="auth-strength-bar"
						class:s1={passwordStrength >= 1}
						class:s2={passwordStrength >= 2}
						class:s3={passwordStrength >= 3}
						class:s4={passwordStrength >= 4}
					></div>
					<div
						class="auth-strength-bar"
						class:s2={passwordStrength >= 2}
						class:s3={passwordStrength >= 3}
						class:s4={passwordStrength >= 4}
					></div>
					<div
						class="auth-strength-bar"
						class:s3={passwordStrength >= 3}
						class:s4={passwordStrength >= 4}
					></div>
					<div class="auth-strength-bar" class:s4={passwordStrength >= 4}></div>
				</div>
			</div>

			<div class="auth-field">
				<label class="auth-label" for="signup-confirm">CONFIRM PASSWORD</label>
				<div class="auth-input-wrap">
					<span class="auth-input-icon">🔒</span>
					<input
						id="signup-confirm"
						class="auth-input"
						type="password"
						placeholder="••••••••••••"
						bind:value={confirmPassword}
					/>
				</div>
			</div>

			<div class="auth-check-row">
				<input id="tos-check" class="auth-check" type="checkbox" bind:checked={termsAccepted} />
				<label class="auth-check-lbl" for="tos-check">
					I agree to the <button type="button" class="auth-link">Terms of Engagement</button> and
					<button type="button" class="auth-link">Fleet Privacy Protocol</button>
				</label>
			</div>

			{#if errorMsg}
				<div class="auth-error">{errorMsg}</div>
			{/if}
			<button class="auth-submit" type="submit">⊳ ENLIST AS COMMANDER</button>

			<div class="auth-divider">
				<span class="auth-divider-txt">ALREADY ENLISTED?</span>
			</div>
			<button class="auth-guest-btn" type="button" onclick={() => switchTab('signin')}
				>SIGN IN TO EXISTING ACCOUNT</button
			>
			</form>
		{/if}
	</div>

	<!-- Status footer -->
	<div class="auth-status">
		<div class="auth-status-dot"></div>
		<span>SERVERS ONLINE · APAC-01</span>
		<span class="auth-status-sep">|</span>
		<span>847 COMMANDERS ACTIVE</span>
		<span class="auth-status-sep">|</span>
		<span>PING 18ms</span>
	</div>
</div>

<style>
	/* ── the card ── */
	.auth-card {
		width: 100%;
		max-width: 400px;
		background: linear-gradient(
			160deg,
			rgba(10, 30, 48, 0.96) 0%,
			rgba(5, 14, 28, 0.97) 60%,
			rgba(3, 10, 20, 0.98) 100%
		);
		border: 1px solid rgba(59, 130, 246, 0.22);
		border-radius: 6px;
		box-shadow:
			0 0 0 1px rgba(59, 130, 246, 0.06),
			0 24px 64px rgba(0, 0, 0, 0.8),
			0 0 60px rgba(59, 130, 246, 0.05);
		position: relative;
		overflow: hidden;
	}

	/* top-edge gradient shine */
	.auth-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent,
			rgba(59, 130, 246, 0.6),
			rgba(59, 130, 246, 0.35),
			transparent
		);
		pointer-events: none;
	}

	/* left-edge gradient shine */
	.auth-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 1px;
		background: linear-gradient(
			180deg,
			rgba(59, 130, 246, 0.4),
			rgba(59, 130, 246, 0.05),
			transparent
		);
		pointer-events: none;
	}

	/* ── card inner ── */
	.auth-card-inner {
		padding: 32px 30px 30px;
	}

	/* ── tab switcher ── */
	.auth-tabs {
		display: flex;
		gap: 0;
		margin-bottom: 28px;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		overflow: hidden;
	}

	.auth-tab {
		flex: 1;
		padding: 9px;
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.16s;
		text-align: center;
		cursor: pointer;
		border: none;
		background: transparent;
		border-bottom: 2px solid transparent;
	}

	.auth-tab:hover {
		color: var(--text-muted);
	}

	.auth-tab-on {
		background: rgba(59, 130, 246, 0.12);
		border-bottom: 2px solid var(--primary);
		color: var(--primary);
	}

	/* ── headline ── */
	.auth-headline {
		font-family: var(--font-title);
		font-size: 22px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		line-height: 1.15;
		margin-bottom: 4px;
		color: var(--text);
	}

	.auth-subline {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		margin-bottom: 24px;
	}

	/* ── fields ── */
	.auth-field {
		margin-bottom: 14px;
	}

	.auth-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--text-dim);
		margin-bottom: 5px;
		display: block;
	}

	.auth-input-wrap {
		position: relative;
	}

	.auth-input-icon {
		position: absolute;
		left: 11px;
		top: 50%;
		transform: translateY(-50%);
		font-size: 12px;
		opacity: 0.35;
		pointer-events: none;
	}

	.auth-input {
		width: 100%;
		padding: 10px 12px 10px 34px;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.14);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--text);
		letter-spacing: 0.04em;
		transition: all 0.15s;
		outline: none;
	}

	.auth-input::placeholder {
		color: var(--text-dim);
		opacity: 0.6;
	}

	.auth-input:focus {
		border-color: rgba(59, 130, 246, 0.45);
		background: rgba(59, 130, 246, 0.07);
		box-shadow:
			0 0 0 2px rgba(59, 130, 246, 0.06),
			0 0 12px rgba(59, 130, 246, 0.04);
	}

	/* ── strength indicator ── */
	.auth-strength {
		display: flex;
		gap: 4px;
		margin-top: 6px;
	}

	.auth-strength-bar {
		flex: 1;
		height: 2px;
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.08);
		transition: all 0.3s;
	}

	.auth-strength-bar.s1 {
		background: var(--red);
	}

	.auth-strength-bar.s2 {
		background: var(--orange);
	}

	.auth-strength-bar.s3 {
		background: var(--gold);
	}

	.auth-strength-bar.s4 {
		background: var(--green);
	}

	/* ── checkbox row ── */
	.auth-check-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 20px;
	}

	.auth-check {
		width: 14px;
		height: 14px;
		border: 1px solid rgba(59, 130, 246, 0.25);
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.04);
		cursor: pointer;
		appearance: none;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		transition: all 0.14s;
	}

	.auth-check:checked {
		background: rgba(59, 130, 246, 0.2);
		border-color: var(--primary);
	}

	.auth-check:checked::after {
		content: '✓';
		font-size: 9px;
		color: var(--primary);
	}

	.auth-check-lbl {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.05em;
		cursor: pointer;
	}

	/* ── forgot link ── */
	.auth-forgot {
		display: block;
		text-align: right;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.08em;
		text-decoration: none;
		margin-bottom: 18px;
		transition: color 0.13s;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
		width: 100%;
	}

	.auth-forgot:hover {
		color: var(--primary);
	}

	.auth-link {
		background: none;
		border: none;
		color: var(--primary);
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		letter-spacing: inherit;
		padding: 0;
		text-decoration: none;
	}

	.auth-link:hover {
		text-decoration: underline;
	}

	/* ── submit button ── */
	.auth-submit {
		width: 100%;
		padding: 12px;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.08));
		border: 1px solid rgba(59, 130, 246, 0.38);
		border-radius: 3px;
		position: relative;
		overflow: hidden;
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.25em;
		color: var(--primary);
		text-transform: uppercase;
		transition: all 0.18s;
		cursor: pointer;
		margin-bottom: 18px;
	}

	.auth-submit::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.55), transparent);
	}

	.auth-submit:hover {
		border-color: rgba(59, 130, 246, 0.65);
		background: rgba(59, 130, 246, 0.2);
		box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
		transform: translateY(-1px);
	}

	/* ── divider ── */
	.auth-divider {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 16px;
	}

	.auth-divider::before,
	.auth-divider::after {
		content: '';
		flex: 1;
		height: 1px;
		background: var(--border-dim);
	}

	.auth-divider-txt {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	/* ── guest / back buttons ── */
	.auth-guest-btn {
		width: 100%;
		padding: 9px;
		background: transparent;
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.15s;
		cursor: pointer;
	}

	.auth-guest-btn:hover {
		border-color: rgba(59, 130, 246, 0.22);
		color: var(--text-muted);
	}

	/* ── bottom status bar ── */
	.auth-status {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 14px;
		padding: 10px 30px;
		border-top: 1px solid var(--border-dim);
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}

	.auth-status-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--green);
		box-shadow: 0 0 5px var(--green);
		animation: pulse 2s infinite;
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.35;
		}
	}

	.auth-status-sep {
		opacity: 0.2;
	}
</style>
