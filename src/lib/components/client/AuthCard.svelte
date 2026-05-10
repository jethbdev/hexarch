<script lang="ts">
	let activeTab = $state<'signin' | 'signup'>('signin');
	let email = $state('');
	let password = $state('');
	let callsign = $state('');
	let confirmPassword = $state('');
	let termsAccepted = $state(false);

	let passwordStrength = $derived.by(() => {
		if (!password) return 0;
		let score = 0;
		if (password.length >= 8) score++;
		if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
		if (/\d/.test(password)) score++;
		if (/[^A-Za-z0-9]/.test(password)) score++;
		return score;
	});

	const strengthClasses = ['s1', 's2', 's3', 's4'] as const;
</script>

<div class="auth-card">
	<div class="auth-card-inner">
		<!-- Tab switcher -->
		<div class="auth-tabs">
			<button
				class="auth-tab"
				class:on={activeTab === 'signin'}
				onclick={() => (activeTab = 'signin')}
			>
				SIGN IN
			</button>
			<button
				class="auth-tab"
				class:on={activeTab === 'signup'}
				onclick={() => (activeTab = 'signup')}
			>
				CREATE ACCOUNT
			</button>
		</div>

		{#if activeTab === 'signin'}
			<!-- SIGN IN FORM -->
			<div>
				<div class="auth-headline">WELCOME BACK,<br>COMMANDER</div>
				<div class="auth-subline">AUTHENTICATE TO ACCESS THE COMMAND NETWORK</div>

				<div class="auth-field">
					<label class="auth-label">CALLSIGN OR EMAIL</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">◈</span>
						<input
							class="auth-input"
							type="text"
							placeholder="ADM_Alpha or fleet@navy.io"
							bind:value={email}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label">PASSWORD</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">🔒</span>
						<input
							class="auth-input"
							type="password"
							placeholder="••••••••••••"
							bind:value={password}
						/>
					</div>
				</div>

				<a class="auth-forgot" href="#">FORGOT PASSWORD?</a>

				<button class="auth-submit">⊳ ACCESS COMMAND BRIDGE</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">OR CONTINUE AS</span>
				</div>
				<button class="auth-guest-btn">GUEST COMMANDER · LIMITED ACCESS</button>
			</div>
		{:else}
			<!-- SIGN UP FORM -->
			<div>
				<div class="auth-headline">JOIN THE<br>FLEET</div>
				<div class="auth-subline">REGISTER YOUR COMMAND IDENTITY</div>

				<div class="auth-field">
					<label class="auth-label">CALLSIGN (USERNAME)</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">◈</span>
						<input
							class="auth-input"
							type="text"
							placeholder="e.g. ADM_Alpha"
							bind:value={callsign}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label">EMAIL ADDRESS</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">✉</span>
						<input
							class="auth-input"
							type="email"
							placeholder="fleet@navy.io"
							bind:value={email}
						/>
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label">PASSWORD</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">🔒</span>
						<input
							class="auth-input"
							type="password"
							placeholder="••••••••••••"
							bind:value={password}
						/>
					</div>
					<div class="auth-strength">
						{#each strengthClasses as cls, i}
							<div class="auth-strength-bar" class:{cls}={passwordStrength > i}></div>
						{/each}
					</div>
				</div>

				<div class="auth-field">
					<label class="auth-label">CONFIRM PASSWORD</label>
					<div class="auth-input-wrap">
						<span class="auth-input-icon">🔒</span>
						<input
							class="auth-input"
							type="password"
							placeholder="••••••••••••"
							bind:value={confirmPassword}
						/>
					</div>
				</div>

				<div class="auth-check-row">
					<input
						class="auth-check"
						type="checkbox"
						id="tos-check"
						bind:checked={termsAccepted}
					/>
					<label class="auth-check-lbl" for="tos-check">
						I agree to the <a href="#">Terms of Engagement</a> and <a href="#">Fleet Privacy Protocol</a>
					</label>
				</div>

				<button class="auth-submit">⊳ ENLIST AS COMMANDER</button>

				<div class="auth-divider">
					<span class="auth-divider-txt">ALREADY ENLISTED?</span>
				</div>
				<button class="auth-guest-btn" onclick={() => (activeTab = 'signin')}>
					SIGN IN TO EXISTING ACCOUNT
				</button>
			</div>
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
	.auth-card {
		width: 100%;
		max-width: 400px;
		background: linear-gradient(160deg, rgba(10, 30, 48, 0.96) 0%, rgba(5, 14, 28, 0.97) 60%, rgba(3, 10, 20, 0.98) 100%);
		border: 1px solid rgba(59, 130, 246, 0.22);
		border-radius: 6px;
		box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.06), 0 24px 64px rgba(0, 0, 0, 0.8), 0 0 60px rgba(59, 130, 246, 0.05);
		position: relative;
		overflow: hidden;
	}

	.auth-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.6), rgba(59, 130, 246, 0.35), transparent);
		pointer-events: none;
		z-index: 1;
	}

	.auth-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 1px;
		background: linear-gradient(180deg, rgba(59, 130, 246, 0.4), rgba(59, 130, 246, 0.05), transparent);
		pointer-events: none;
		z-index: 1;
	}

	.auth-card-inner {
		padding: 32px 30px 30px;
		position: relative;
		z-index: 2;
	}

	/* tab switcher */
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

	.auth-tab.on {
		background: rgba(59, 130, 246, 0.12);
		border-bottom: 2px solid var(--primary);
		color: var(--primary);
	}

	/* headline */
	.auth-headline {
		font-family: var(--font-title);
		font-size: 22px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		line-height: 1.15;
		margin-bottom: 4px;
	}

	.auth-subline {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		margin-bottom: 24px;
	}

	/* fields */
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
		box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.06), 0 0 12px rgba(59, 130, 246, 0.04);
	}

	/* strength indicator */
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

	/* checkbox row */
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

	.auth-check-lbl a {
		color: var(--primary);
		text-decoration: none;
	}

	.auth-check-lbl a:hover {
		text-decoration: underline;
	}

	/* forgot link */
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
	}

	.auth-forgot:hover {
		color: var(--primary);
	}

	/* submit button */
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

	/* divider */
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

	/* guest / back buttons */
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

	/* bottom status bar */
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
		position: relative;
		z-index: 2;
	}

	.auth-status-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--green);
		box-shadow: 0 0 5px var(--green);
		animation: pulse 2s infinite;
		flex-shrink: 0;
	}

	.auth-status-sep {
		opacity: 0.2;
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 0.6;
		}
		50% {
			opacity: 1;
		}
	}
</style>
