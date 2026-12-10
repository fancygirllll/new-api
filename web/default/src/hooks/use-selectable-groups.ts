/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useQuery } from '@tanstack/react-query'

import { getUserGroups } from '@/lib/api'

/**
 * Resolve the groups the current user can actually select.
 *
 * `auto` is a routing helper rather than a real group, so it is excluded from
 * both the count and the list. When only one group remains, group-related UI
 * carries no information on a single-group site and should stay hidden.
 */
export function useSelectableGroups(): {
  groups: string[]
  selectableCount: number
  showGroup: boolean
} {
  const { data } = useQuery({
    queryKey: ['user-groups'],
    queryFn: getUserGroups,
    staleTime: 0,
    select: (res) =>
      res.success && res.data
        ? Object.keys(res.data).filter((group) => group !== 'auto')
        : [],
  })

  const groups = data ?? []

  return {
    groups,
    selectableCount: groups.length,
    showGroup: groups.length > 1,
  }
}
