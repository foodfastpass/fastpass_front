import { Alert } from '@mui/material'

interface ErrorBoxProps {
  message?: string
}

function ErrorBox({ message = '요청을 처리하지 못했습니다.' }: ErrorBoxProps) {
  return <Alert severity="error">{message}</Alert>
}

export default ErrorBox

