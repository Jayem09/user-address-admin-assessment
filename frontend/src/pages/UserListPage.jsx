import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { listUsers } from '../api/users.js'
import ErrorState from '../components/ErrorState.jsx'
import LoadingState from '../components/LoadingState.jsx'

export default function UserListPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadUsers() {
    setLoading(true)
    setError('')
    try {
      setUsers(await listUsers())
    } catch (err) {
      setError(err.message || 'Unable to load users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    listUsers()
      .then((data) => {
        if (active) {
          setUsers(data)
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load users.')
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return <LoadingState label="Loading users" />
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadUsers} />
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Users</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.75, maxWidth: 720 }}>
          Select a user to review profile details and manage their saved addresses.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {users.map((user) => (
          <Grid key={user.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <Card>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: '#e6f4f5',
                        color: 'primary.dark',
                        flex: '0 0 auto',
                      }}
                    >
                      <PersonOutlineOutlinedIcon />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h6" noWrap>
                        {user.firstName} {user.lastName}
                      </Typography>
                      <Typography color="text.secondary" noWrap>
                        {user.email}
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip
                    icon={<HomeWorkOutlinedIcon />}
                    label={`${user.addresses.length} ${user.addresses.length === 1 ? 'address' : 'addresses'}`}
                    sx={{ alignSelf: 'flex-start' }}
                  />

                  <Button
                    component={RouterLink}
                    to={`/users/${user.id}`}
                    variant="contained"
                    endIcon={<ChevronRightIcon />}
                    fullWidth
                  >
                    Manage profile
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}
