import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import { useState, type PropsWithChildren } from 'react'

export function AppProviders({children}: PropsWithChildren){
    const[queryClient] = useState(
        ()=>
            new QueryClient({
                defaultOptions:{
                    queries:{
                        retry:1,
                        refetchOnWindowFocus: false,
                        staleTime:30_00,
                    },
                    mutations:{
                        retry:0
                    }
                }
            })
    );
    return(
        <QueryClientProvider client={queryClient}>
            {children}
            {import.meta.env.DEV ? (
                <ReactQueryDevtools initialIsOpen={false}/>
            ):null}
        </QueryClientProvider>
    )
}