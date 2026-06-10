import { Box, CircularProgress, Typography } from '@mui/material'

export default function LoadingState({ label = 'Loading' }) {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 280, gap: 2 }}>
      <CircularProgress size={32} />
      <Typography color="text.secondary">{label}</Typography>
    </Box>
  )
}
