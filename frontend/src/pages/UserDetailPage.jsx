import AddIcon from '@mui/icons-material/Add'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined'
import { useEffect, useMemo, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  createAddress,
  deleteAddress,
  getUser,
  updateAddress,
  updateUserProfile,
} from '../api/users.js'
import ErrorState from '../components/ErrorState.jsx'
import LoadingState from '../components/LoadingState.jsx'

const emptyAddress = {
  line1: '',
  line2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'USA',
}

export default function UserDetailPage() {
  const { userId } = useParams()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState({ email: '', firstName: '', lastName: '' })
  const [draftAddress, setDraftAddress] = useState(emptyAddress)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const fullName = useMemo(() => {
    if (!user) return ''
    return `${user.firstName} ${user.lastName}`
  }, [user])

  async function loadUser() {
    setLoading(true)
    setError('')
    try {
      const data = await getUser(userId)
      setUser(data)
      setProfile({ email: data.email, firstName: data.firstName, lastName: data.lastName })
    } catch (err) {
      setError(err.message || 'Unable to load this user.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getUser(userId)
      .then((data) => {
        if (active) {
          setUser(data)
          setProfile({ email: data.email, firstName: data.firstName, lastName: data.lastName })
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load this user.')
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
  }, [userId])

  function updateProfileField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }))
  }

  function updateAddressField(addressId, field, value) {
    setUser((current) => ({
      ...current,
      addresses: current.addresses.map((address) =>
        address.id === addressId ? { ...address, [field]: value } : address,
      ),
    }))
  }

  function updateDraftAddressField(field, value) {
    setDraftAddress((current) => ({ ...current, [field]: value }))
  }

  async function saveProfile(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const updated = await updateUserProfile(userId, profile)
      setUser(updated)
      setProfile({ email: updated.email, firstName: updated.firstName, lastName: updated.lastName })
      setNotice('Profile saved.')
    } catch (err) {
      setError(err.message || 'Unable to save profile.')
    } finally {
      setSaving(false)
    }
  }

  async function saveAddress(address) {
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const updated = await updateAddress(userId, address.id, address)
      setUser(updated)
      setNotice('Address saved.')
    } catch (err) {
      setError(err.message || 'Unable to save address.')
    } finally {
      setSaving(false)
    }
  }

  async function addAddress(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const updated = await createAddress(userId, draftAddress)
      setUser(updated)
      setDraftAddress(emptyAddress)
      setNotice('Address added.')
    } catch (err) {
      setError(err.message || 'Unable to add address.')
    } finally {
      setSaving(false)
    }
  }

  async function removeAddress(addressId) {
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const updated = await deleteAddress(userId, addressId)
      setUser(updated)
      setNotice('Address removed.')
    } catch (err) {
      setError(err.message || 'Unable to remove address.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <LoadingState label="Loading profile" />
  }

  if (error && !user) {
    return <ErrorState message={error} onRetry={loadUser} />
  }

  return (
    <Stack spacing={3}>
      <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />} sx={{ alignSelf: 'flex-start' }}>
        Back to users
      </Button>

      <Box>
        <Typography variant="h4">{fullName}</Typography>
        <Typography color="text.secondary" sx={{ mt: 0.75 }}>
          Manage profile information and the addresses associated with this user.
        </Typography>
      </Box>

      {error ? <Alert severity="error">{error}</Alert> : null}
      {notice ? <Alert severity="success">{notice}</Alert> : null}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Stack component="form" spacing={2.5} onSubmit={saveProfile}>
                <Typography variant="h6">Profile</Typography>
                <TextField
                  label="First name"
                  value={profile.firstName}
                  onChange={(event) => updateProfileField('firstName', event.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label="Last name"
                  value={profile.lastName}
                  onChange={(event) => updateProfileField('lastName', event.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={(event) => updateProfileField('email', event.target.value)}
                  required
                  fullWidth
                />
                <Button type="submit" variant="contained" startIcon={<SaveOutlinedIcon />} disabled={saving}>
                  Save profile
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1}>
              <Box>
                <Typography variant="h5">Addresses</Typography>
                <Typography color="text.secondary">
                  {user.addresses.length} saved {user.addresses.length === 1 ? 'address' : 'addresses'}
                </Typography>
              </Box>
            </Stack>

            {user.addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                saving={saving}
                onChange={updateAddressField}
                onSave={saveAddress}
                onDelete={removeAddress}
              />
            ))}

            <Card>
              <CardContent>
                <Stack component="form" spacing={2} onSubmit={addAddress}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <AddIcon color="primary" />
                    <Typography variant="h6">Add address</Typography>
                  </Stack>
                  <AddressFields
                    address={draftAddress}
                    onChange={(field, value) => updateDraftAddressField(field, value)}
                  />
                  <Button type="submit" variant="outlined" startIcon={<AddIcon />} disabled={saving}>
                    Add address
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  )
}

function AddressCard({ address, saving, onChange, onSave, onDelete }) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
            <Typography variant="h6">Address #{address.id}</Typography>
            <Tooltip title="Delete address">
              <span>
                <IconButton color="error" onClick={() => onDelete(address.id)} disabled={saving}>
                  <DeleteOutlineOutlinedIcon />
                </IconButton>
              </span>
            </Tooltip>
          </Stack>
          <Divider />
          <AddressFields
            address={address}
            onChange={(field, value) => onChange(address.id, field, value)}
          />
          <Button
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
            onClick={() => onSave(address)}
            disabled={saving}
            sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' } }}
          >
            Save address
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

function AddressFields({ address, onChange }) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 8 }}>
        <TextField
          label="Address line 1"
          value={address.line1}
          onChange={(event) => onChange('line1', event.target.value)}
          required
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <TextField
          label="Address line 2"
          value={address.line2 || ''}
          onChange={(event) => onChange('line2', event.target.value)}
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          label="City"
          value={address.city}
          onChange={(event) => onChange('city', event.target.value)}
          required
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <TextField
          label="State"
          value={address.state}
          onChange={(event) => onChange('state', event.target.value)}
          required
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <TextField
          label="Postal code"
          value={address.postalCode}
          onChange={(event) => onChange('postalCode', event.target.value)}
          required
          fullWidth
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          label="Country"
          value={address.country}
          onChange={(event) => onChange('country', event.target.value)}
          required
          fullWidth
        />
      </Grid>
    </Grid>
  )
}
