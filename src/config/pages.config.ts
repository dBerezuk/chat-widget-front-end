import {
	EWorkspaceAccessRole,
	type IWorkspace,
	type IWorkspaceWithRole
} from '@/types'

class PagesConfig {
	readonly home = '/'
	readonly lk = '/lk'
	readonly settings = `${this.lk}/settings`
	readonly settingsAppearance = `${this.settings}/appearance`
	readonly settingsNotifications = `${this.settings}/notifications`
	readonly settingsLanguage = `${this.settings}/language`
	readonly help = `${this.lk}/help`
	readonly contact = `${this.lk}/contact`
	readonly auth = '/auth'
	readonly login = '/auth/login'
	readonly register = '/auth/register'
	readonly forgotPassword = '/auth/forgot-password'
	readonly resetPassword = '/auth/reset-password'
	readonly widget = '/widget'

	publicWidget(publicKey: string) {
		return `${this.widget}/${encodeURIComponent(publicKey)}`
	}

	workspaceInvitation(token: string) {
		return `/workspace/invitation?token=${encodeURIComponent(token)}`
	}

	withInvitation(path: string, token?: string) {
		return token ? `${path}?invitation=${encodeURIComponent(token)}` : path
	}

	workspace(id: IWorkspace['id']) {
		return `${this.lk}/${id}`
	}

	workspaceEntry({ id, role }: Pick<IWorkspaceWithRole, 'id' | 'role'>) {
		return role === EWorkspaceAccessRole.AGENT
			? this.workspaceMessages(id)
			: this.workspace(id)
	}

	workspaceMessages(id: IWorkspace['id']) {
		return `${this.workspace(id)}/messages`
	}

	workspaceConversation(id: IWorkspace['id'], conversationId: string) {
		return `${this.workspaceMessages(id)}/${encodeURIComponent(conversationId)}`
	}

	workspaceWidget(id: IWorkspace['id']) {
		return `${this.workspace(id)}/widget`
	}

	workspaceEmployees(id: IWorkspace['id']) {
		return `${this.workspace(id)}/employees`
	}

	workspaceReports(id: IWorkspace['id']) {
		return `${this.workspace(id)}/reports`
	}

	workspaceSettings(id: IWorkspace['id']) {
		return `${this.workspace(id)}/workspace-settings`
	}

	workspaceMySettings(id: IWorkspace['id']) {
		return `${this.workspace(id)}/my-settings`
	}

	workspaceMyWorkingHours(id: IWorkspace['id']) {
		return `${this.workspaceMySettings(id)}/working-hours`
	}

	workspaceOwnership(id: IWorkspace['id']) {
		return `${this.workspaceSettings(id)}/ownership`
	}

	workspaceNotifications(id: IWorkspace['id']) {
		return `${this.workspaceSettings(id)}/notifications`
	}

	workspaceWorkingHours(id: IWorkspace['id']) {
		return `${this.workspaceSettings(id)}/working-hours`
	}
}

export const PAGES = new PagesConfig()
