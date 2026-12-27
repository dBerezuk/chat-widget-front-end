import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { type TWidgetCustomizerForm, widgetCustomizerSchema } from '@/schemas'
import { widgetService } from '@/services'
import type { TWorkspaceParams } from '@/types'
import { parseWidgetDomains, setFormErrors } from '@/utils'

import { getWidgetFormValues } from './utils'
import type { TWidgetTab } from './widget-customizer.types'

export function useWidgetCustomizer(onInvalid: (tab: TWidgetTab) => void) {
	const { workspaceId } = useParams<TWorkspaceParams>()
	const queryClient = useQueryClient()
	const {
		data: widget,
		isPending: isLoading,
		error
	} = useQuery({
		queryKey: QUERY_KEYS.widget.byWorkspace(workspaceId),
		queryFn: () => widgetService.getByWorkspaceId(workspaceId)
	})
	const form = useForm<TWidgetCustomizerForm>({
		resolver: zodResolver(widgetCustomizerSchema),
		values: getWidgetFormValues(widget),
		mode: 'onChange'
	})
	const mutation = useMutation({
		mutationKey: QUERY_KEYS.widget.update(workspaceId),
		mutationFn: (values: TWidgetCustomizerForm) =>
			widgetService.update(workspaceId, {
				isActive: values.isActive,
				allowedDomains: parseWidgetDomains(values.allowedDomains),
				settings: { ...widget?.settings, ...values.settings }
			}),
		onSuccess: async updatedWidget => {
			form.reset(getWidgetFormValues(updatedWidget))
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.widget.byWorkspace(workspaceId)
				}),
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.byId(workspaceId)
				})
			])
			toast.success('Widget updated')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	return {
		widget,
		form,
		isLoading,
		error,
		isPending: mutation.isPending,
		onSubmit: form.handleSubmit(
			values => mutation.mutate(values),
			errors =>
				onInvalid(
					errors.settings?.customCss
						? 'css'
						: errors.allowedDomains
							? 'website'
							: errors.settings?.primaryColor
								? 'appearance'
								: 'content'
				)
		)
	}
}
