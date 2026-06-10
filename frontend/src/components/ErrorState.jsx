import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'
import { Alert, Button, Stack } from '@mui/material'

export default function ErrorState({ message, onRetry }) {
  return (
    <Stack spacing={2}>
      <Alert icon={<ReportProblemOutlinedIcon />} severity="error">
        {message}
      </Alert>
      {onRetry ? (
        <Button variant="outlined" onClick={onRetry} sx={{ alignSelf: 'flex-start' }}>
          Try again
        </Button>
      ) : null}
    </Stack>
  )
}
