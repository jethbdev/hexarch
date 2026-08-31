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

<div class="rivals-auth-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="auth-center-wrap">
		<div class="rivals-auth-card">
			<div class="auth-card-inner">
				<!-- Brand shield header -->
				<div class="login-brand">
					<div class="shield-wrap">
						<svg viewBox="0 0 100 100" class="w-8 h-8 text-white" fill="none">
							<path
								d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
								fill="#facc15"
							/>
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
				<button class="rivals-auth-submit" type="submit">ACCESS COMMAND BRIDGE</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">OR CONTINUE AS</span>
				</div>
				<button class="rivals-guest-btn" type="button">GUEST COMMANDER · LIMITED ACCESS</button>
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
				<button class="rivals-auth-submit" type="submit">ENLIST AS COMMANDER</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">ALREADY ENLISTED?</span>
				</div>
				<button class="rivals-guest-btn" type="button" onclick={() => switchTab('signin')}>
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
</div>
</div>

<style>
	.rivals-auth-page {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100vh;
		width: 100vw;
		overflow: hidden;
		background: #0c1017;
	}

	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #d4e4f0 0%, #e2edf5 50%, #c8dceb 100%);
		background-image: radial-gradient(rgba(0, 0, 0, 0.15) 1.2px, transparent 1.2px);
		background-size: 8px 8px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #38a169 0%, #2f855a 50%, #1e5a3c 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(0, 0, 0, 0.18) 1.5px, transparent 1.5px);
		background-size: 8px 8px;
		opacity: 0.25;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 16px;
		height: 32px;
		background: rgba(15, 23, 42, 0.12);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 20px;
		height: 40px;
		background: rgba(56, 189, 248, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
	}

	.auth-center-wrap {
		position: relative;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		padding: 20px;
	}

	.rivals-auth-card {
		width: 100%;
		max-width: 440px;
		background: rgba(18, 24, 36, 0.96);
		border: 1px solid #28364a;
		position: relative;
		overflow: hidden;
		box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 20px rgba(56, 189, 248, 0.15);
		clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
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
		border-bottom: 1px solid #28364a;
	}

	.shield-wrap {
		width: 34px;
		height: 34px;
		filter: drop-shadow(0 0 10px rgba(245, 197, 24, 0.5));
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.login-title {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-4deg);
	}

	.login-sub {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		margin-top: 3px;
	}

	/* Tab switcher */
	.auth-tabs {
		display: flex;
		gap: 6px;
		margin-bottom: 20px;
		background: rgba(14, 18, 26, 0.9);
		padding: 4px;
		border: 1px solid #28364a;
	}

	.auth-tab {
		flex: 1;
		padding: 8px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #94a3b8;
		transition: all 0.15s;
		text-align: center;
		cursor: pointer;
		border: 1px solid transparent;
		background: transparent;
		transform: skewX(-8deg);
	}

	.auth-tab:hover {
		color: #ffffff;
	}

	.auth-tab-on {
		background: rgba(245, 197, 24, 0.15);
		border-color: var(--rivals-gold);
		color: var(--rivals-gold);
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.3);
	}

	/* Headline */
	.auth-headline {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		line-height: 1.15;
		margin-bottom: 2px;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.auth-subline {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		margin-bottom: 18px;
	}

	/* Fields */
	.auth-field {
		margin-bottom: 12px;
	}

	.auth-label {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #94a3b8;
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
		font-size: 12px;
		color: #38bdf8;
		pointer-events: none;
	}

	.auth-input {
		width: 100%;
		padding: 10px 12px 10px 32px;
		background: #0d131c;
		border: 1px solid #28364a;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 700;
		color: #ffffff;
		letter-spacing: 0.04em;
		transition: all 0.15s;
		outline: none;
	}

	.auth-input::placeholder {
		color: #64748b;
	}

	.auth-input:focus {
		border-color: #38bdf8;
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.3);
	}

	/* Strength indicator */
	.auth-strength {
		display: flex;
		gap: 4px;
		margin-top: 6px;
	}

	.auth-strength-bar {
		flex: 1;
		height: 3px;
		background: rgba(255, 255, 255, 0.08);
		transition: all 0.3s;
	}

	.auth-strength-bar.s1 { background: #ef4444; }
	.auth-strength-bar.s2 { background: #f97316; }
	.auth-strength-bar.s3 { background: var(--rivals-gold); }
	.auth-strength-bar.s4 { background: #10b981; }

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
		border: 1px solid #28364a;
		background: #0d131c;
		cursor: pointer;
		appearance: none;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		transition: all 0.14s;
	}

	.auth-check:checked {
		background: rgba(56, 189, 248, 0.2);
		border-color: #38bdf8;
	}

	.auth-check:checked::after {
		content: '✓';
		font-size: 10px;
		color: #38bdf8;
	}

	.auth-check-lbl {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.04em;
		cursor: pointer;
	}

	.auth-forgot {
		display: block;
		text-align: right;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.04em;
		margin-bottom: 14px;
		transition: color 0.13s;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
		width: 100%;
	}

	.auth-forgot:hover {
		color: #38bdf8;
	}

	.auth-link {
		background: none;
		border: none;
		color: #38bdf8;
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		font-weight: inherit;
		padding: 0;
	}

	.auth-link:hover {
		text-decoration: underline;
	}

	.auth-error {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 800;
		color: #ef4444;
		background: rgba(239, 68, 68, 0.12);
		border: 1px solid rgba(239, 68, 68, 0.4);
		padding: 8px 12px;
		margin-bottom: 12px;
	}

	.rivals-auth-submit {
		width: 100%;
		padding: 12px;
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: #000000;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		border: none;
		cursor: pointer;
		transform: skewX(-10deg);
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
		margin-bottom: 14px;
		transition: all 0.15s ease;
	}

	.rivals-auth-submit:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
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
		background: #28364a;
	}

	.auth-divider-txt {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.rivals-guest-btn {
		width: 100%;
		padding: 10px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: #cbd5e1;
		background: #141c28;
		border: 1px solid #28364a;
		cursor: pointer;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
	}

	.rivals-guest-btn:hover {
		border-color: #38bdf8;
		background: #1d273a;
		color: #ffffff;
	}

	/* Status footer */
	.auth-status {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		padding: 8px 24px;
		border-top: 1px solid #28364a;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
		background: rgba(0, 0, 0, 0.4);
	}

	.auth-status-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: #10b981;
		box-shadow: 0 0 8px #10b981;
	}

	.auth-status-sep {
		opacity: 0.3;
	}
</style>

