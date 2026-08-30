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

<div class="auth-card panel clip accent-cyan">
	<div class="auth-card-inner">
		<!-- Brand shield header -->
		<div class="login-brand">
			<div class="shield-wrap">
				<svg viewBox="0 0 34 34" fill="none" stroke="var(--cyan)" stroke-width="1.5">
					<path d="M17 2 30 7v9c0 8-5.5 13.5-13 16C9.5 29.5 4 24 4 16V7l13-5z" />
					<path d="M11 17l4 4 8-8" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</div>
			<div>
				<div class="login-title">COMMAND PROTOCOL</div>
				<div class="login-sub">TACTICAL NETWORK // AUTHENTICATION REQUIRED</div>
			</div>
		</div>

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
				<div class="auth-headline">WELCOME BACK, COMMANDER</div>
				<div class="auth-subline">ENTER CREDENTIALS TO ACCESS FLEET TELEMETRY</div>

				<div class="auth-field">
					<label class="auth-label" for="signin-callsign">COMMAND EMAIL</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">◈</span>
						<input
							id="signin-callsign"
							class="auth-input"
							type="email"
							name="email"
							placeholder="commander@fleet.navy"
							bind:value={email}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label" for="signin-password">SECURITY CIPHER</label>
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
				<button class="cta-btn auth-submit" type="submit">ACCESS COMMAND BRIDGE</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">OR CONTINUE AS</span>
				</div>
				<button class="ghost-btn auth-guest-btn" type="button">GUEST COMMANDER · LIMITED ACCESS</button>
			</form>
		{:else}
			<!-- SIGN UP FORM -->
			<form method="POST" action="?/signup" use:enhance>
				<input type="hidden" name="redirect" value={data.redirectParam ?? ''} />
				<div class="auth-headline">JOIN THE FLEET</div>
				<div class="auth-subline">REGISTER YOUR COMMAND IDENTITY</div>

				<div class="auth-field">
					<label class="auth-label" for="signup-callsign">CALLSIGN</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">◈</span>
						<input
							id="signup-callsign"
							class="auth-input"
							type="text"
							placeholder="e.g. ADM_VANGUARD"
							name="callsign"
							bind:value={callsign}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label" for="signup-email">COMMAND EMAIL</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">✉</span>
						<input
							id="signup-email"
							class="auth-input"
							type="email"
							placeholder="commander@fleet.navy"
							name="email"
							bind:value={email}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label" for="signup-password">SECURITY CIPHER</label>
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
					<label class="auth-label" for="signup-confirm">CONFIRM CIPHER</label>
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
						<button type="button" class="auth-link">Fleet Protocol</button>
					</label>
				</div>

				{#if errorMsg}
					<div class="auth-error">{errorMsg}</div>
				{/if}
				<button class="cta-btn auth-submit" type="submit">ENLIST AS COMMANDER</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">ALREADY ENLISTED?</span>
				</div>
				<button class="ghost-btn auth-guest-btn" type="button" onclick={() => switchTab('signin')}>
					SIGN IN TO EXISTING ACCOUNT
				</button>
			</form>
		{/if}
	</div>

	<!-- Status footer -->
	<div class="auth-status">
		<div class="auth-status-dot"></div>
		<span>SERVERS ONLINE // APAC-01</span>
		<span class="auth-status-sep">|</span>
		<span>847 ACTIVE</span>
		<span class="auth-status-sep">|</span>
		<span>PING 18ms</span>
	</div>
</div>

<style>
	.auth-card {
		width: 100%;
		max-width: 440px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		box-shadow: 0 16px 48px rgba(0, 0, 0, 0.8);
	}

	.auth-card-inner {
		padding: 28px 24px 22px;
	}

	.login-brand {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 20px;
		padding-bottom: 16px;
		border-bottom: 1px solid var(--line);
	}

	.shield-wrap {
		width: 32px;
		height: 32px;
		filter: drop-shadow(0 0 8px rgba(62, 230, 255, 0.6));
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}
	.shield-wrap svg {
		width: 100%;
		height: 100%;
	}

	.login-title {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 2px;
		color: var(--ink);
		line-height: 1;
	}

	.login-sub {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-top: 3px;
	}

	/* Tab switcher */
	.auth-tabs {
		display: flex;
		gap: 4px;
		margin-bottom: 20px;
		background: var(--panel-2);
		padding: 3px;
		border: 1px solid var(--line);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.auth-tab {
		flex: 1;
		padding: 8px;
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--ink-dim);
		transition: all 0.15s;
		text-align: center;
		cursor: pointer;
		border: none;
		background: transparent;
	}

	.auth-tab:hover {
		color: var(--ink);
	}

	.auth-tab-on {
		background: rgba(62, 230, 255, 0.12);
		color: var(--cyan);
		box-shadow: 0 0 10px rgba(62, 230, 255, 0.2);
	}

	/* Headline */
	.auth-headline {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		line-height: 1.15;
		margin-bottom: 2px;
		color: var(--ink);
	}

	.auth-subline {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-bottom: 18px;
	}

	/* Fields */
	.auth-field {
		margin-bottom: 12px;
	}

	.auth-label {
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--ink-faint);
		margin-bottom: 4px;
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
		font-size: 11px;
		opacity: 0.4;
		color: var(--cyan);
		pointer-events: none;
	}

	.auth-input {
		width: 100%;
		padding: 9px 12px 9px 32px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--ink);
		letter-spacing: 0.5px;
		transition: all 0.15s;
		outline: none;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.auth-input::placeholder {
		color: var(--ink-faint);
	}

	.auth-input:focus {
		border-color: var(--cyan);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.25);
	}

	/* Strength indicator */
	.auth-strength {
		display: flex;
		gap: 4px;
		margin-top: 6px;
	}

	.auth-strength-bar {
		flex: 1;
		height: 2px;
		background: rgba(255, 255, 255, 0.08);
		transition: all 0.3s;
	}

	.auth-strength-bar.s1 {
		background: var(--red);
	}
	.auth-strength-bar.s2 {
		background: #ff7820;
	}
	.auth-strength-bar.s3 {
		background: var(--amber);
	}
	.auth-strength-bar.s4 {
		background: var(--green);
	}

	/* Checkbox row */
	.auth-check-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 16px;
	}

	.auth-check {
		width: 14px;
		height: 14px;
		border: 1px solid var(--line-strong);
		background: var(--panel-2);
		cursor: pointer;
		appearance: none;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		transition: all 0.14s;
	}

	.auth-check:checked {
		background: rgba(62, 230, 255, 0.2);
		border-color: var(--cyan);
	}

	.auth-check:checked::after {
		content: '✓';
		font-size: 9px;
		color: var(--cyan);
	}

	.auth-check-lbl {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		cursor: pointer;
	}

	.auth-forgot {
		display: block;
		text-align: right;
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		margin-bottom: 14px;
		transition: color 0.13s;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
		width: 100%;
	}

	.auth-forgot:hover {
		color: var(--cyan);
	}

	.auth-link {
		background: none;
		border: none;
		color: var(--cyan);
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		padding: 0;
	}

	.auth-link:hover {
		text-decoration: underline;
	}

	.auth-error {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--red);
		background: rgba(255, 70, 85, 0.1);
		border: 1px solid rgba(255, 70, 85, 0.3);
		padding: 8px 12px;
		margin-bottom: 12px;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.auth-submit {
		width: 100%;
		padding: 12px;
		font-size: 16px;
		letter-spacing: 2px;
		margin-bottom: 14px;
	}

	/* Divider */
	.auth-divider {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 12px;
	}

	.auth-divider::before,
	.auth-divider::after {
		content: '';
		flex: 1;
		height: 1px;
		background: var(--line);
	}

	.auth-divider-txt {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		letter-spacing: 1.5px;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.auth-guest-btn {
		width: 100%;
		padding: 8px;
		font-size: 9.5px;
		letter-spacing: 1px;
	}

	/* Status footer */
	.auth-status {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		padding: 8px 24px;
		border-top: 1px solid var(--line);
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		background: rgba(0, 0, 0, 0.3);
	}

	.auth-status-dot {
		width: 5px;
		height: 5px;
		background: var(--green);
		box-shadow: 0 0 6px var(--green);
		animation: pulse 2s infinite;
	}

	.auth-status-sep {
		opacity: 0.3;
	}
</style>

