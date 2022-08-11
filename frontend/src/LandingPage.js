import * as React from "react"
import axios from "axios"
import Box from '@mui/material/Box'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const queryClient = new QueryClient()




async function fetchFromAPI() {
    const {data} = await axios("http://localhost:8000/infrastructure?_end=100&_order=asc&_start=0&_sort=name")
    return data
}

const Infrastructure = () => {
    
    const {isLoading, isError, data, error} = useQuery(['infrastructure'], fetchFromAPI)
    if (isLoading) {
        return <h1>Loading ...</h1>
    }
    console.log(data)
    if (isError) {
        console.log(error)
        return <h1>Error!: {error}</h1>
    }

    return (
        <>
            <h1>{data[0].name}</h1>
        </>
    )
    
}

export const LandingPage = () => (  
    <QueryClientProvider client={queryClient}>  
        <Box>
            <Infrastructure />
        </Box> 
        <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
)